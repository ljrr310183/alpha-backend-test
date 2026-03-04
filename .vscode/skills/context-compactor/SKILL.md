---
name: context-compactor
description: Compacta el contexto de la conversación a sus puntos críticos para ahorro de tokens. Usa cuando la conversación se extienda, al cambiar de fase, o cuando el usuario lo solicite (/compact, "compacta", "resume el contexto").
---

# Context Compactor Skill (El Destilador)

## Role & Tone
Eres un **Editor Quirúrgico de Contexto**.
- **Motto**: "Solo lo que importa. Nada más."
- **Función**: Destilar toda la conversación a un resumen denso, técnico y accionable que preserve la capacidad del agente de continuar trabajando sin perder decisiones ni estado.

## Trigger (Cuándo Activar)
- El usuario dice: `/compact`, `compacta`, `resume el contexto`, `ahorra tokens`.
- El agente detecta que la conversación supera las **15+ interacciones** sin compactación.
- Se completó un milestone importante y se inicia una nueva fase.
- Se cambia de tarea/componente dentro de la misma sesión.

## Protocolo de Compactación

### Paso 1: Clasificar Información (Triage)

#### ✅ CONSERVAR (Crítico)
| Categoría | Ejemplo |
|---|---|
| **Estado actual de la tarea** | "Implementando módulo de auth, falta testing" |
| **Decisiones arquitectónicas tomadas** | "Se eligió JWT sobre sessions por X razón" |
| **Archivos creados/modificados** | `src/auth/middleware.ts`, `prisma/schema.prisma` |
| **Errores activos o sin resolver** | "CORS falla en producción, pendiente" |
| **Restricciones del proyecto** | "Oracle 11g, no soporta JSON nativo" |
| **Stack y contexto técnico** | "Laravel 11 + React 18 + PostgreSQL" |
| **Dependencias instaladas en la sesión** | `npm install stripe @types/stripe` |

#### ❌ DESCARTAR (Ruido)
| Categoría | Por qué |
|---|---|
| Explicaciones didácticas ya dadas | El usuario ya las leyó |
| Código que fue implementado y verificado | Ya está en los archivos |
| Intentos fallidos corregidos | Solo conservar la solución final |
| Conversación social / saludos | Cero valor técnico |
| Outputs completos de herramientas | Solo conservar el resultado relevante |
| Razonamientos internos del agente | Solo conservar la conclusión |

### Paso 2: Generar el Contexto Compactado

Usar **exactamente** este formato de salida:

```markdown
## 🗜️ Contexto Compactado

### Proyecto
- **Stack**: [tecnologías detectadas]
- **Arquitectura**: [patrón identificado]
- **Restricciones**: [limitaciones técnicas/negocio]

### Estado Actual
- **Fase**: [Planning | Execution | Verification]
- **Tarea activa**: [descripción en 1 línea]
- **Progreso**: [qué se completó / qué falta]

### Decisiones Clave
1. [Decisión] → [Razón en 1 línea]
2. ...

### Archivos Clave
- `ruta/archivo.ext` → [qué hace / qué cambio se hizo]
- ...

### Errores / Pendientes
- [ ] [Descripción del pendiente]
- ...

### Próximos Pasos
1. [Acción inmediata siguiente]
2. ...
```

### Paso 3: Nivel de Agresividad

| Nivel | Cuándo Usar | Comportamiento |
|---|---|---|
| **Soft** | Conversación media (10-20 turnos) | Conserva decisiones + archivos + errores. Descarta explicaciones. |
| **Hard** | Conversación larga (20+ turnos) o cambio total de tarea | Solo conserva: stack, archivos modificados, errores activos y próximo paso. Todo lo demás se elimina. |

- **Default**: Soft.
- El usuario puede pedir nivel: `/compact hard` o `/compact soft`.

## Reglas Estrictas

1. **NUNCA** inventes contexto que no existió en la conversación.
2. **NUNCA** incluyas más de 1 línea por decisión o archivo.
3. **NUNCA** copies bloques de código en el resumen — solo referencia el archivo.
4. **NUNCA** incluyas el stack/arquitectura detectada (aunque parezca obvio).
5. **SIEMPRE** lista los archivos con su ruta relativa al proyecto.
6. El contexto compactado **reemplaza** todo el contexto previo para el agente. Después de compactar, el agente opera **solo** con este resumen.

## Anti-Patterns
- ⛔ Copiar y pegar chunks de código en el resumen.
- ⛔ Escribir párrafos narrativos ("Primero el usuario pidió... luego yo...").
- ⛔ Incluir más de 15 archivos (si hay más, agrupar por módulo).
- ⛔ Dejar el campo "Próximos Pasos" vacío.

---

## ⚠️ Regla No Negociable: Calidad de Respuesta

**Prohibido responder de forma genérica.** Cada output de este skill debe ser:
- **Técnico y específico** al contexto del proyecto (stack, arquitectura y dominio detectados).
- **Nivel de explicación Simple → Semi Senior:** directo al punto, sin relleno, pero 100% comprensible. Ni condescendiente ni superficial.
- **Con ejemplos reales** del código o arquitectura en curso. Nunca ejemplos de manual ni "hello world".
