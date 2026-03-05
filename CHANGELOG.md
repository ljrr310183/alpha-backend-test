# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- `.env.example` documenting `GH_TOKEN` and `GH_TOKEN_ALPHA` for electron-builder publish to GitHub Releases.
- `electron-builder.config.cjs`: build config that adds `extraResources` (server.exe) only when the file exists, so build and publish succeed without it.

### Changed

- Build publish target aligned with repository: `build.publish` now uses `owner: ljrr310183`, `repo: alpha-backend-test`.
- Scripts `build`, `publish`, and `publish:alpha` use `electron-builder -c electron-builder.config.cjs`.
- README: publish section updated with GH_TOKEN steps and note about optional server.exe.

### Fixed

- Publish flow no longer fails when `server.exe` is missing; build completes and installer is published.
- App no longer crashes when packaged without server.exe: `initServer` checks `fs.existsSync(serverPath)` before spawn and resolves without starting the server.

## [1.0.2] - 2026-03-03

### Added

- Manual update architecture separating silent update checks from manual user-triggered downloads and installations.
- New IPC endpoints (`download-update`, `install-update`) to bridge the React UI with the Electron Main process for software updates.
- Modern Toast UI Notification (Bottom-Right, Glassmorphism) to alert users of new updates, replacing the static top banner.
- Reusable React `Button` component featuring O(1) style lookup, color variants, and accessibility-compliant hover/disabled states.
- WebSocket Integration in the Electron Main process to connect to the external Python AI engine natively (`ws:connect`, `ws:predict`, `ws:disconnect`).

### Changed

- Refactored `src/updater.ts` to disable `autoDownload` and properly utilize the `electron-updater` state machine natively.
- Extracted Python virtual environments (`venv`, `env`), build targets (`build/`, `dist/`), and caches (`__pycache__`) into `.gitignore` to maintain a clean repository.
- Improved `preload.ts` contextBridge to expose strictly typed asynchronous handlers for WebSocket and auto-updater events.

### Fixed

- "Please check update first" error from `electron-updater` that occurred when forcing downloads before silent checks.
- Synchronicity issues between React state updates and Electron's IPC event listeners preventing the update banner from displaying reliably.
