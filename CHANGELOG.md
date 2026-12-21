# Changelog

## [0.15.1](https://github.com/ZeitOnline/estimation-station/compare/0.15.0...0.15.1) (2026-12-21)


### Bug Fixes

* **deps:** update node:26-slim docker digest to 733cc44 (CVE-2026-143945) ([#139](https://github.com/ZeitOnline/estimation-station/issues/139)) ([c3f1a4b](https://github.com/ZeitOnline/estimation-station/commit/c3f1a4b8bea39df64dcb796a0dc83709704a03ad))

## [0.15.0](https://github.com/ZeitOnline/estimation-station/compare/0.14.1...0.15.0) (2026-11-30)


### Features

* show ticket comments and the description of the right issue type ([#115](https://github.com/ZeitOnline/estimation-station/issues/115)) ([e2e0fd6](https://github.com/ZeitOnline/estimation-station/commit/e2e0fd68009363d33bd959d9bfa57d530e5c1c63))

## [0.14.1](https://github.com/ZeitOnline/estimation-station/compare/0.14.0...0.14.1) (2026-11-30)


### Bug Fixes

* point the Jira base URL at the renamed Atlassian site ([#113](https://github.com/ZeitOnline/estimation-station/issues/113)) ([6ab5ebf](https://github.com/ZeitOnline/estimation-station/commit/6ab5ebfa3b46d2240ed236a5445808ac6965f51b))

## [0.14.0](https://github.com/ZeitOnline/estimation-station/compare/0.13.2...0.14.0) (2026-11-26)


### Features

* pick tickets from the Jira backlog and render their description ([#109](https://github.com/ZeitOnline/estimation-station/issues/109)) ([86c2c57](https://github.com/ZeitOnline/estimation-station/commit/86c2c573e087c4ce320a7b5317aaede12695d825))
* redesign voting cards, participant seats and the reveal ([#111](https://github.com/ZeitOnline/estimation-station/issues/111)) ([de3a3bc](https://github.com/ZeitOnline/estimation-station/commit/de3a3bca3c640620f48aeeae5fd69160a0d4275f))

## [0.13.2](https://github.com/ZeitOnline/estimation-station/compare/0.13.1...0.13.2) (2026-11-24)


### Bug Fixes

* align the biome config schema with the locked version ([#103](https://github.com/ZeitOnline/estimation-station/issues/103)) ([e9649a7](https://github.com/ZeitOnline/estimation-station/commit/e9649a79212f0678f6a271590c7cd744cc9b1e8d))

## [0.13.1](https://github.com/ZeitOnline/estimation-station/compare/0.13.0...0.13.1) (2026-11-24)


### Bug Fixes

* skip the login when the SSO session is still alive ([#101](https://github.com/ZeitOnline/estimation-station/issues/101)) ([7241261](https://github.com/ZeitOnline/estimation-station/commit/7241261f84b8167c7d05e43f31e5825d77c66529))

## [0.13.0](https://github.com/ZeitOnline/estimation-station/compare/0.12.1...0.13.0) (2026-11-23)


### Features

* give every participant a cartoon avatar ([#99](https://github.com/ZeitOnline/estimation-station/issues/99)) ([4c70e5d](https://github.com/ZeitOnline/estimation-station/commit/4c70e5d72d4bb07e1b66f9d9529ce36ed1a9f1fa))

## [0.12.1](https://github.com/ZeitOnline/estimation-station/compare/0.12.0...0.12.1) (2026-10-22)


### Miscellaneous Chores

* upgrade dependencies ([c2d0f3e](https://github.com/ZeitOnline/estimation-station/commit/c2d0f3e930bf1be7bfa7ca83abb2865fd6d79dfd))

## [0.12.0](https://github.com/ZeitOnline/estimation-station/compare/0.11.0...0.12.0) (2026-10-02)


### Features

* update @sveltejs/adapter-node to 6.0.0 and migrate to SvelteKit 3 ([#36](https://github.com/ZeitOnline/estimation-station/issues/36)) ([b67dcad](https://github.com/ZeitOnline/estimation-station/commit/b67dcad1b188683760fee6d1cf7ccc4851331eba))

## [0.11.0](https://github.com/ZeitOnline/estimation-station/compare/0.10.0...0.11.0) (2026-08-25)


### Features

* add beloved 13 story points again ([#34](https://github.com/ZeitOnline/estimation-station/issues/34)) ([846448b](https://github.com/ZeitOnline/estimation-station/commit/846448bd0d371a57fd6ae524d45b3cd6ba7ba083))

## [0.10.0](https://github.com/ZeitOnline/estimation-station/compare/0.9.3...0.10.0) (2026-07-31)


### Features

* add a theme switcher and fix dark mode contrast issues ([#31](https://github.com/ZeitOnline/estimation-station/issues/31)) ([82a5347](https://github.com/ZeitOnline/estimation-station/commit/82a534789bd00ebbd511410841786dea8cc92fed))

## [0.9.3](https://github.com/ZeitOnline/estimation-station/compare/0.9.2...0.9.3) (2026-07-29)


### Bug Fixes

* update Jira section header ([#29](https://github.com/ZeitOnline/estimation-station/issues/29)) ([6e5af6f](https://github.com/ZeitOnline/estimation-station/commit/6e5af6fedb8e7a5bb4240d65f66aa5857752bbba))

## [0.9.2](https://github.com/ZeitOnline/estimation-station/compare/0.9.1...0.9.2) (2026-07-29)


### Bug Fixes

* **ci:** refuse to promote an image that predates the release ([#26](https://github.com/ZeitOnline/estimation-station/issues/26)) ([b292d6a](https://github.com/ZeitOnline/estimation-station/commit/b292d6a96c45cb4f1a7af89638c31a8e68969992))

## [0.9.1](https://github.com/ZeitOnline/estimation-station/compare/0.9.0...0.9.1) (2026-07-29)


### Bug Fixes

* **ci:** stop cancelling in-progress main runs ([#24](https://github.com/ZeitOnline/estimation-station/issues/24)) ([7fb558c](https://github.com/ZeitOnline/estimation-station/commit/7fb558cc8f70e54fd9c9a5250a9f1feb8af77f23))

## [0.9.0](https://github.com/ZeitOnline/estimation-station/compare/0.8.0...0.9.0) (2026-07-29)


### Features

* implement OIDC session management with localStorage ([#22](https://github.com/ZeitOnline/estimation-station/issues/22)) ([c48b2fd](https://github.com/ZeitOnline/estimation-station/commit/c48b2fd80dd23ca4e023ea5d4715ce490059aa2b))

## [0.8.0](https://github.com/ZeitOnline/estimation-station/compare/0.7.0...0.8.0) (2026-07-29)


### Features

* add ticket preview functionality with Jira integration ([#19](https://github.com/ZeitOnline/estimation-station/issues/19)) ([afc6eb2](https://github.com/ZeitOnline/estimation-station/commit/afc6eb2ff970e55bd66a2aa0feb540037a2a175b))
* enhance Jira ticket handling with normalization and improved UX ([#20](https://github.com/ZeitOnline/estimation-station/issues/20)) ([21039ae](https://github.com/ZeitOnline/estimation-station/commit/21039ae4a61d0fe98c187a0529eeb2de93f7b854))

## [0.7.0](https://github.com/ZeitOnline/estimation-station/compare/0.6.0...0.7.0) (2026-07-24)


### Features

* add transition handling for Jira issues and refine status updates ([#17](https://github.com/ZeitOnline/estimation-station/issues/17)) ([120deae](https://github.com/ZeitOnline/estimation-station/commit/120deaea69831f293c4276f5a8364348415a6ffe))

## [0.6.0](https://github.com/ZeitOnline/estimation-station/compare/0.5.1...0.6.0) (2026-07-23)


### Features

* add direct integration with jira for assigning story points ([#7](https://github.com/ZeitOnline/estimation-station/issues/7)) ([fb10d8c](https://github.com/ZeitOnline/estimation-station/commit/fb10d8c9c73420c4b360401d0cb7ee4c2cb0aa6e))


### Bug Fixes

* **deployment:** move variables to env section ([#15](https://github.com/ZeitOnline/estimation-station/issues/15)) ([e9e5e13](https://github.com/ZeitOnline/estimation-station/commit/e9e5e13c9b884fabdd452d1d5a2ba34561473480))

## [0.5.1](https://github.com/ZeitOnline/estimation-station/compare/0.5.0...0.5.1) (2026-07-23)


### Bug Fixes

* update footer to use runtime environment variable ([#13](https://github.com/ZeitOnline/estimation-station/issues/13)) ([464bd8a](https://github.com/ZeitOnline/estimation-station/commit/464bd8abb158cde61c7b1f77568076054ee9f85b))

## [0.5.0](https://github.com/ZeitOnline/estimation-station/compare/0.4.0...0.5.0) (2026-07-23)


### Features

* add application version to footer with build time injection ([#11](https://github.com/ZeitOnline/estimation-station/issues/11)) ([6da5d03](https://github.com/ZeitOnline/estimation-station/commit/6da5d03dd158001a5af763c63fceb97840c04655))

## [0.4.0](https://github.com/ZeitOnline/estimation-station/compare/0.3.1...0.4.0) (2026-07-22)


### Features

* implement take over moderation functionality ([#8](https://github.com/ZeitOnline/estimation-station/issues/8)) ([8747d36](https://github.com/ZeitOnline/estimation-station/commit/8747d364e7abec2ea949c962581b5cc712a10dc5))

## [0.3.1](https://github.com/ZeitOnline/estimation-station/compare/0.3.0...0.3.1) (2026-07-21)


### Bug Fixes

* adjust architecture diagram formatting in README ([dbb6dbf](https://github.com/ZeitOnline/estimation-station/commit/dbb6dbf8c0141939bfb55e6435c54925acb0e05f))

## [0.3.0](https://github.com/ZeitOnline/estimation-station/compare/0.2.0...0.3.0) (2026-07-20)


### Features

* add health check route and probes to deployment ([#4](https://github.com/ZeitOnline/estimation-station/issues/4)) ([76691f4](https://github.com/ZeitOnline/estimation-station/commit/76691f4f39af80b5fcdf295edf3aad8d7b88c29f))
* implement OIDC authentication and remove legacy auth modes ([#2](https://github.com/ZeitOnline/estimation-station/issues/2)) ([f83f73e](https://github.com/ZeitOnline/estimation-station/commit/f83f73e3996111730a566e41e7e4dc403a4f97da))

## [0.2.0](https://github.com/ZeitOnline/estimation-station/compare/0.1.1...0.2.0) (2026-07-17)


### Features

* add initial files ([9524096](https://github.com/ZeitOnline/estimation-station/commit/9524096e783f46d44257865d916cd836e77929d9))
* add new social media icons and update UI components ([450bdb9](https://github.com/ZeitOnline/estimation-station/commit/450bdb91d28ebaac00eb45ad4d94b0b2c1f78815))
* implement in-memory room logic and WebSocket server ([3525407](https://github.com/ZeitOnline/estimation-station/commit/3525407c9902804bab2c46266e9985e6d3427163))
* refactor Dockerfile, update environment variables ([cc97d0f](https://github.com/ZeitOnline/estimation-station/commit/cc97d0fb26a5613ad71af8050cda2aa5a33ca615))
* update namespace to estimation-station in kustomization files ([86e7c68](https://github.com/ZeitOnline/estimation-station/commit/86e7c68a03193b265365ef1d8a71d9a62ed197b1))
* update namespace to estimation-station in kustomization files ([852fa04](https://github.com/ZeitOnline/estimation-station/commit/852fa041563dbbaf94523057a749dc59f3f08419))
* update README, change project name, and add favicon assets ([bc86fe4](https://github.com/ZeitOnline/estimation-station/commit/bc86fe43a09c24e03ed57f877854889186de3a7a))
* update styles and improve layout across components ([e7c27db](https://github.com/ZeitOnline/estimation-station/commit/e7c27db117c1ad61452078d20d40bdd6df0f1a78))
