---
name: electron-testing-suite
description: Implementa testing para apps Electron con Jest para unit tests en renderer, Spectron para e2e simulando user interactions, y mocks para IPC calls.
---

# Skill: Electron Testing Suite

## Propósito
Implementar estrategia de testing completa para apps Electron, usando Jest para unit tests en renderer (React components), Spectron/WebDriver para e2e tests simulando user interactions en desktop windows, y mocks para IPC calls entre main y renderer processes.

## Contexto del Proyecto
En Alpha-Backend, testing cubre UI React, IPC communications, y integrations Python. Estrategia separa unit (aislado) de e2e (full app), con mocks para subprocess calls.

## Entradas
- Código base: main.ts, src/components/, python scripts.
- Requerimientos: Cobertura >80%, tests para IPC y UI flows.

## Proceso
1. **Unit Testing (Jest)**:
   - Renderer: Test components con React Testing Library, mock IPC via contextBridge mocks.
   - Main: Test handlers IPC con Jest, mock electron APIs (e.g., app, BrowserWindow).

2. **Integration Testing**:
   - Test IPC flows: Invocar handlers desde renderer mock, verificar responses.
   - Mock subprocess: Stub python executions con resultados fijos.

3. **E2E Testing (Spectron/WebDriver)**:
   - Launch app completa: `await app.start()`.
   - Simular UI: Click buttons, input text, verify windows.
   - Test flows: Configurar script Python, run, check output en UI.

4. **Mocks y Fixtures**:
   - IPC mocks: `jest.mock` para preload functions.
   - Data fixtures: JSON samples para Python outputs.
   - Environment: Test en CI con electron binary.

5. **Configuración**:
   - jest.config.js: Setup para Electron renderer.
   - Scripts: `npm test` para unit, `npm test:e2e` para Spectron.

## Salidas
- Tests en `__tests__/` o `tests/` folders.
- Mocks en `tests/mocks/`.
- Config en jest.config.js, spectron config.

## Sub-Skills Activados
- typescript-code-guardian para typed test fixtures.
- code-quality-auditor para revisar test coverage.
