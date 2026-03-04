---
name: python-backend-integrator
description: Integra scripts Python para tasks backend como data processing o ML, usando subprocess en Electron main process, manejando async con promises y validando inputs. Inicialmente enfocado en WebSocket para comunicación en tiempo real entre Electron y servicios externos.
---

# Skill: Python Backend Integrator

## Propósito
Integrar scripts Python para tareas backend en apps Electron, usando subprocess para ejecutar scripts seguros, manejando async con promises y validando inputs. Inicialmente enfocado en WebSocket para comunicación en tiempo real entre Electron y servicios externos.

## Contexto del Proyecto
En Alpha-Backend, Python maneja WebSocket connections para data streaming o real-time updates, llamados desde la UI React vía IPC para evitar bloqueos.

## Entradas
- Scripts Python (e.g., websocket_server.py con asyncio y websockets).
- Requerimientos: Conectar a WebSocket endpoint, enviar/recibir mensajes JSON.

## Proceso
1. **Configuración de Subprocess**:
   - En main.ts: Usar child_process.spawn para iniciar script Python con WebSocket server.
   - Pasar puerto y configuración vía args.

2. **Manejo Async**:
   - Wrap en promises para integración con IPC.
   - Manejar reconexiones y timeouts.

3. **Validación de Inputs**:
   - Sanitize URLs y mensajes antes de enviar a Python.
   - Validar formato JSON de responses.

4. **Gestión de WebSocket**:
   - Implementar en Python con websockets library.
   - Handle events: on_connect, on_message, on_error.

5. **Distribución**:
   - Bundle Python runtime y scripts en electron-builder extraFiles.

## Salidas
- Handlers IPC en main.ts para 'start-websocket', 'send-message'.
- Scripts Python en python/ con WebSocket logic.
- Utils para manejo de conexiones.

## Sub-Skills Activados
- typescript-code-guardian para typing de WebSocket messages.
- electron-testing-suite para tests de WebSocket flows.
