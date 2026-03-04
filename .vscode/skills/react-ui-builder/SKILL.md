---
name: react-ui-builder
description: Construye componentes React para interfaz desktop, usando hooks para estado local, context para global, y optimizando renders con memoization para evitar lag en Electron.
---

# Skill: React UI Builder

## Propósito
Desarrollar componentes React eficientes para apps Electron, enfocándose en performance desktop: usar hooks para estado local, context para estado global compartido con main process, y técnicas de memoization (memo, useMemo, useCallback) para minimizar re-renders en interfaces complejas.

## Contexto del Proyecto
En Alpha-Backend, la UI React maneja configuración de backend tasks Python y visualización de resultados. Componentes deben integrar con IPC para data desde main process, evitando lag en operaciones pesadas.

## Entradas
- Mockups o requerimientos UI (e.g., panel de configuración con inputs y botones).
- Estado compartido vía IPC (e.g., resultados de scripts Python).

## Proceso
1. **Estructura de Componentes**:
   - Usa Atomic Design: atoms (botones, inputs), molecules (formularios), organisms (paneles completos).
   - Componentes funcionales con hooks: useState para local, useContext para global.

2. **Gestión de Estado**:
   - Estado local: useState para UI temp (e.g., form values).
   - Estado global: Context Provider para data persistente (e.g., config settings).
   - Sincronización IPC: useEffect para escuchar eventos del main process.

3. **Optimización de Performance**:
   - Memoization: React.memo para componentes, useMemo para cálculos, useCallback para event handlers.
   - Lazy loading: React.lazy para routes o modales pesados.
   - Evitar re-renders: Keys únicas en listas, shallow compare en context.

4. **Integración con Electron**:
   - Preload para acceder a APIs Node (e.g., filesystem via IPC).
   - Responsive design con CSS Grid/Flexbox, considerando desktop resolutions.

## Salidas
- Componentes en `src/components/`, con index.ts para exports.
- Context en `src/context/`, providers para estado global.
- Hooks custom en `src/hooks/` para lógica reusable.

## Sub-Skills Activados
- typescript-code-guardian para typing de props y context.
- electron-testing-suite para unit tests de componentes.
