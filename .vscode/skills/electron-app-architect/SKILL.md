---
name: electron-app-architect
description: Diseña arquitectura para apps Electron, separando procesos main (Node.js) y renderer (React), manejando IPC para comunicación segura y optimizando builds cross-platform con electron-builder.
---

# Skill: Electron App Architect

## Propósito
Configurar la estructura base de una app Electron con separación clara entre proceso main (Node.js para sistema operativo) y renderer (React para UI), implementando IPC channels seguros para data flow entre procesos, y optimizando el build pipeline con electron-builder para distribuciones cross-platform.

## Contexto del Proyecto
En Alpha-Backend, usa Electron para crear una app desktop que combina backend tasks (Python) con interfaz React. Arquitectura debe evitar mixing de concerns: main process maneja filesystem, subprocess calls a Python, renderer solo UI.

## Entradas
- Requerimientos funcionales (e.g., UI para configurar backend tasks).
- Stack: TypeScript en main, React en renderer, Python para computations.

## Proceso
1. **Separar Procesos**:
   - Main process: `main.ts` con BrowserWindow, app lifecycle, menu setup.
   - Renderer process: `src/` con React components, usando preload script para IPC exposición segura.

2. **Implementar IPC Seguro**:
   - Preload script: Define contextBridge para métodos expuestos (e.g., `invoke('run-python-script')`).
   - Main handlers: Valida inputs antes de ejecutar subprocess.

3. **Configurar Build**:
   - electron-builder.json: Define targets (win, mac, linux), icon paths, file includes/excludes.
   - Scripts en package.json: `compile` para build, `publish` para auto-update.

4. **Gestión de Estado Global**:
   - Usa context en renderer para app state, sincronizado vía IPC con main.

## Salidas
- Estructura de folders: `main.ts`, `src/`, `preload.ts`, `electron-builder.json`.
- Código boilerplate para IPC channels y window management.

## Sub-Skills Activados
- typescript-code-guardian para type safety en IPC.
- electron-testing-suite para validar IPC flows.
