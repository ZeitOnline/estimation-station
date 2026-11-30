// =============================================================================
// GET /api/jira/preview?issue=… — title + description of a ticket, so the
// room can show what is being estimated. `issue` is a browse link or a bare
// key. Same auth as the story-points write: the Jira token is server-side
// only, and ticket content is internal, so a production build requires the
// same Bearer token the WebSocket enforces.
//
// Projects whose text lives in custom fields instead of `description` are
// covered by JIRA_DESCRIPTION_FIELDS (comma-separated, first filled field
// wins), JIRA_DESCRIPTION_FIELDS_BY_TYPE (a field to try first per issue
// type) and JIRA_DESCRIPTION_PLACEHOLDERS (template lines that do not count
// as text) — see the Jira section of the README.
//
// The ticket's newest comments come along (newest first). They are an extra:
// if Jira refuses them, the preview is sent without.
// =============================================================================

import { error } from '@sveltejs/kit';
import { requireApiUser } from '#lib/server/api-auth.js';
import {
	descriptionConfig,
	getIssueComments,
	getIssuePreview,
	JiraError,
	jiraConfig,
	parseIssueKey
} from '#lib/server/jira/jira.js';
import {
	JIRA_API_TOKEN,
	JIRA_BASE_URL,
	JIRA_DESCRIPTION_FIELDS,
	JIRA_DESCRIPTION_FIELDS_BY_TYPE,
	JIRA_DESCRIPTION_PLACEHOLDERS,
	JIRA_EMAIL,
	JIRA_STORY_POINTS_FIELD
} from '$app/env/private';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ request, url }) => {
	await requireApiUser(request);

	const issueKey = parseIssueKey(url.searchParams.get('issue') ?? '');
	if (!issueKey) {
		error(400, 'issue must be a Jira link (…/browse/ENG-958) or an issue key');
	}

	const cfg = jiraConfig({
		JIRA_BASE_URL,
		JIRA_EMAIL,
		JIRA_API_TOKEN,
		JIRA_STORY_POINTS_FIELD
	});
	if (!cfg) {
		error(503, 'Jira ist nicht konfiguriert (siehe docs/jira-story-points-plan.md).');
	}

	const description = descriptionConfig({
		JIRA_DESCRIPTION_FIELDS,
		JIRA_DESCRIPTION_FIELDS_BY_TYPE,
		JIRA_DESCRIPTION_PLACEHOLDERS
	});

	try {
		// descriptionHtml is built from escaped text and a fixed tag set (see
		// adfToHtml), so the room page may inject it as-is. The full text is
		// sent; the page caps the height and scrolls instead of cutting it.
		// The comment HTML is built the same way.
		const [{ key, summary, status, descriptionHtml }, { comments, total }] = await Promise.all([
			getIssuePreview(cfg, issueKey, description),
			getIssueComments(cfg, issueKey).catch(() => ({ comments: [], total: 0 }))
		]);
		return Response.json({
			ok: true,
			key,
			summary,
			status,
			descriptionHtml,
			comments,
			commentTotal: total
		});
	} catch (err) {
		if (err instanceof JiraError) {
			error(err.status >= 400 && err.status < 500 ? err.status : 502, `Jira: ${err.message}`);
		}
		error(502, `Jira request failed: ${err instanceof Error ? err.message : String(err)}`);
	}
};
