# Agentes y Skills para Alpha-Backend

Proyecto: App Electron moderna con TypeScript, React y Python para backend tasks.

## Skills Necesarios

### electron-app-architect

Diseña arquitectura para apps Electron, separando procesos main (Node.js) y renderer (React), manejando IPC para comunicación segura y optimizando builds cross-platform con electron-builder.

### react-ui-builder

Construye componentes React para interfaz desktop, usando hooks para estado local, context para global, y optimizando renders con memoization para evitar lag en Electron.

### typescript-code-guardian

Enforce calidad TypeScript en Electron/React, verificando tipos estrictos, evitando any, validando interfaces para APIs y manejando errores con union types.

### python-backend-integrator

Integra scripts Python para tasks backend como data processing o ML, usando subprocess en Electron main process, manejando async con promises y validando inputs. Inicialmente enfocado en WebSocket para comunicación en tiempo real.

### electron-testing-suite

Implementa testing para apps Electron con Jest para unit tests en renderer, Spectron para e2e simulando user interactions, y mocks para IPC calls.

### context-compactor

Compacta el contexto de la conversación a sus puntos críticos para ahorro de tokens. Usa cuando la conversación se extienda, al cambiar de fase, o cuando el usuario lo solicite (/compact, "compacta", "resume el contexto").

### token-optimizer

Optimiza archivos estáticos (skills, prompts, docs, configs) para reducir el consumo de tokens entre 20-40% sin perder significado ni precisión técnica. Usa cuando el usuario pida optimizar tokens o al crear/modificar skills.

## Uso

Activar estos skills en .vscode/skills/ para soporte específico en desarrollo.

## Reglas no negociables:
- Revisar siempre este fichero al recibir la solicitud del usuario
- No se permiten respuestas genericas
- Al solicitar explicacion o hacer preguntas o detectar intencion De preguntas:
  - Siempre Responder en Español
  - Siempre usar la skill token-optimizer para respuestas rapidas con el coDigo que funciona para el escenario actual
  - No se Debe aplicar coDigo, solo mostrar la solucion correcta.
- si el usuario solicita guiatura en como hacer algo, tu unica tarea es indicar a nivel de codigo que tiene que hacer y como lo implementaria.