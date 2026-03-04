---
name: typescript-code-guardian
description: Enforce calidad TypeScript en Electron/React, verificando tipos estrictos, evitando any, validando interfaces para APIs y manejando errores con union types.
---

# Skill: TypeScript Code Guardian

## Propósito
Mantener calidad de código TypeScript en apps Electron/React, enfocándose en tipos estrictos (noImplicitAny, strictNullChecks), interfaces bien definidas para IPC y APIs, y manejo de errores con union types y discriminants para robustez en runtime.

## Contexto del Proyecto
En Alpha-Backend, TypeScript se usa en main process (Electron APIs) y renderer (React components). Código debe ser type-safe para evitar bugs en IPC communications y UI state, especialmente con Python integrations.

## Entradas
- Código TS existente o nuevo (e.g., interfaces para IPC channels, types para React props).
- Config tsconfig.json: strict flags enabled.

## Proceso
1. **Configuración Estricta**:
   - tsconfig.json: Activar "strict": true, "noImplicitAny": true, "noUncheckedIndexedAccess": true.
   - Evitar any: Usar unknown o tipos específicos.

2. **Definición de Interfaces**:
   - Interfaces para IPC: e.g., `interface IpcRequest { type: 'run-script', payload: { script: string } }`.
   - Props de componentes: Strict typing con required/optional fields.

3. **Manejo de Errores**:
   - Union types: `Result<T, E>` para success/error states.
   - Discriminants: `{ type: 'success', data: T } | { type: 'error', message: string }`.
   - Try/catch con tipos: Catch blocks typed para Electron errors.

4. **Validación en Runtime**:
   - Zod o io-ts para validar inputs de IPC, especialmente data de Python scripts.
   - Type guards: Functions como `isIpcMessage(msg: any): msg is IpcRequest`.

5. **Linter/Formatter**:
   - ESLint con @typescript-eslint rules.
   - Prettier para consistencia.

## Salidas
- Interfaces en `src/types/`, con index.ts exports.
- Utils en `src/utils/` para type guards y validation.
- Config actualizada en tsconfig.json y .eslintrc.

## Sub-Skills Activados
- electron-testing-suite para validar types en tests.
- code-quality-auditor para revisar overall quality.
