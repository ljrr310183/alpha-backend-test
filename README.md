# Alpha Backend

Cross-platform desktop application built with **Electron** and **TypeScript**, featuring automatic updates, a modern **React** UI, and accessibility-focused design for users with motor disabilities.

> Built by [EyegazerLabs](https://github.com/EyegazerLabs)

---

## Tech Stack

| Layer           | Technology                                |
| --------------- | ----------------------------------------- |
| Desktop Runtime | Electron 40                               |
| Language        | TypeScript 5 (ESM)                        |
| UI              | React 19 + Lucide Icons                   |
| Bundler         | Bun                                       |
| IPC Bridge      | `contextBridge` + `ipcRenderer.invoke`    |
| WebSocket       | `ws` (Node) ↔ Python server (PyInstaller) |
| Auto-Updates    | `electron-updater`                        |
| Packaging       | `electron-builder` (NSIS installer)       |

## Architecture

```
┌─────────────────────────────────────────────┐
│  Renderer (React)                           │
│  src/App.tsx → preload.cjs → IPC Bridge     │
├─────────────────────────────────────────────┤
│  Main Process (Electron)                    │
│  main.ts → ipc-handlers.ts                  │
│         → src/app.ts (window + server mgmt) │
│         → src/updater.ts (auto-updates)     │
├─────────────────────────────────────────────┤
│  AI Server (Python → server.exe)            │
│  WebSocket on ws://localhost:8765            │
│  Spawned as child process in production     │
└─────────────────────────────────────────────┘
```

## Project Structure

```
Alpha-Backend/
├── main.ts              # Electron entry point
├── ipc-handlers.ts      # IPC handlers (ws:connect, ws:predict, ws:disconnect)
├── preload.ts           # Context bridge (electronAPI)
├── src/
│   ├── app.ts           # BrowserWindow + server lifecycle
│   ├── updater.ts       # Auto-update flow
│   ├── App.tsx          # React root component
│   ├── App.css          # Styles
│   ├── index.tsx        # React entry point
│   └── index.html       # HTML shell
├── server/
│   └── server.py        # Python WebSocket AI server
├── server.exe           # Compiled server (PyInstaller)
├── dist/                # Bundled UI output
├── release/             # Installer output (electron-builder)
└── package.json
```

## Prerequisites

- [Bun](https://bun.sh) ≥ 1.3
- [Node.js](https://nodejs.org) ≥ 22 (for Electron)
- [Python 3.10+](https://python.org) (only for AI server development)

## Getting Started

### Install dependencies

```bash
bun install
```

### Development

```bash
bun run dev
```

This runs three processes concurrently:

- **dev:ui** — Bundles React with watch mode → `dist/`
- **dev:preload** — Bundles preload script → `preload.cjs`
- **dev:electron** — Runs Electron via Nodemon (auto-reload on changes)

> **Note:** In development, `server.exe` is NOT auto-spawned. Run it manually if you need the AI server:
>
> ```bash
> ./server.exe
> ```

### Build Installer

```bash
bun run build
```

Output: `release/Alpha Backend Setup <version>.exe`

This command:

1. Cleans `dist/`
2. Bundles React UI + copies `index.html` to `dist/`
3. Bundles preload script
4. Packages with `electron-builder` (NSIS installer for Windows x64)

### Release (patch + build)

```bash
bun run release
```

### Publish (release + upload a GitHub Releases)

1. Crea un [Personal Access Token](https://github.com/settings/tokens) con scope `repo`.
2. Define la variable de entorno (Windows: `set GH_TOKEN=tu_token`; Linux/macOS: `export GH_TOKEN=tu_token`).
3. Ejecuta:

```bash
bun run publish
```

Para publicar en canal alpha (usa `GH_TOKEN_ALPHA` si está definido, si no `GH_TOKEN`):

```bash
bun run publish:alpha
```

El build usa el repo definido en `package.json` → `build.publish` (owner/repo). Si no tienes `server.exe` en la raíz, el build sigue funcionando; la app empaquetada omitirá el arranque del servidor si no encuentra el binario.

## IPC API

The renderer communicates with the main process through `window.electronAPI`:

| Method            | Channel           | Description                                |
| ----------------- | ----------------- | ------------------------------------------ |
| `wsConnect()`     | `ws:connect`      | Connect to AI server (ws://localhost:8765) |
| `wsPredict(text)` | `ws:predict`      | Send text, receive AI predictions          |
| `wsDisconnect()`  | `ws:disconnect`   | Close WebSocket connection                 |
| `getAppVersion()` | `get-app-version` | Get app version from package.json          |

## Production Notes

- **Server lifecycle**: In production (`app.isPackaged`), `server.exe` is auto-spawned from `resources/` and killed on app quit.
- **No Python required**: End users don't need Python installed — the server is compiled via PyInstaller.
- **Auto-updates**: The app checks for updates on launch via `electron-updater` with a generic provider.

## License

Private — © EyegazerLabs
