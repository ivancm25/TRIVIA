---
name: revisar-codigo
description: Code review de los cambios pendientes con un sub-agente (revisor-codigo) antes de subir a git. Úsala siempre antes de cada commit o push a main, y cuando se pida "revisa el código", "revisa antes de subir" o similar.
---

# Revisar el código antes de subirlo

Cada push a `main` publica la web en GitHub Pages, así que antes de subir hay que revisar los cambios con el sub-agente `revisor-codigo`.

## Pasos

1. **Recoger los cambios** (sin modificar el árbol de trabajo ni las ramas locales; `git fetch` solo actualiza `origin/*`):
   - `git status --short`
   - `git diff` (cambios sin preparar)
   - `git diff --staged` (cambios preparados)
   - `git fetch origin` si hay conexión, y después `git log --oneline origin/main..HEAD` y `git diff origin/main...HEAD` (commits locales aún no subidos).
   - Para archivos nuevos sin seguimiento (`??`), anota su ruta: el sub-agente los leerá enteros.

   Si no hay ningún cambio ni commits pendientes de subir, dilo y termina.

2. **Lanzar el sub-agente** con la herramienta Agent:
   - `subagent_type: "revisor-codigo"`
   - `description`: "Code review antes de subir"
   - `prompt`: la lista de archivos cambiados (incluidos los nuevos sin seguimiento), los commits pendientes de subir y el diff completo, indicando qué parte es sin preparar, preparada o ya commiteada. Si el diff es muy grande, pasa la lista de archivos y pídele que lea los diffs él mismo con `git diff`.

3. **Mostrar el resultado** al usuario: el veredicto y los hallazgos con su severidad y `archivo:línea`. Si son muchos, agrupa los menores, pero no omitas ningún bloqueante ni importante.

4. **Si hay hallazgos**, pregunta si se arreglan (todos o cuáles). Después de arreglarlos, vuelve al paso 1 y lanza de nuevo la revisión hasta que el veredicto sea `LISTO PARA SUBIR` o el usuario decida seguir así.

5. **No hagas commit ni push por tu cuenta**: solo cuando el usuario lo pida. Si el último veredicto es `NO SUBIR` y aun así quiere subir, avísale primero de los hallazgos bloqueantes.
