# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

TRIVIA (antes "GAIME"): trivial web sobre IA y Claude Code, creado por Iván Cuiñas. Toda la interfaz y las preguntas están en español.

HTML/CSS/JS puro: no hay build, dependencias, linter ni tests. Se ejecuta abriendo `index.html` directamente en el navegador (protocolo `file://`). Por eso los scripts se cargan con `<script>` clásicos y variables globales. No uses ES modules ni `fetch` de archivos locales: no funcionan con `file://`.

Repositorio: https://github.com/ivancm25/TRIVIA. Se publica con GitHub Pages desde la raíz de `main` en https://ivancm25.github.io/TRIVIA/; cada push a `main` actualiza la web.

## Comandos

- Abrir el juego: `Start-Process index.html` (PowerShell)
- Comprobar sintaxis y contar las preguntas por categoría y nivel (requiere Node):
  ```
  node -e "const fs=require('fs');let s=fs.readFileSync('js/questions.js','utf8');for(const f of fs.readdirSync('js/questions'))s+=';'+fs.readFileSync('js/questions/'+f,'utf8');const Q=new Function(s+';return QUESTIONS')();const c={};Q.forEach(q=>{const k=q.category+'/'+q.level;c[k]=(c[k]||0)+1});console.log(Q.length,c);new Function(fs.readFileSync('js/game.js','utf8'))"
  ```

## Antes de subir

Antes de cada commit o push a `main`, ejecuta siempre la skill `/revisar-codigo` (`.claude/skills/revisar-codigo/`). Lanza el sub-agente `revisor-codigo` (`.claude/agents/revisor-codigo.md`), que revisa el diff y da un veredicto. No subas con veredicto `NO SUBIR` sin avisar.

## Arquitectura

- `js/questions.js` define el array global `QUESTIONS` con las 80 preguntas originales. Los archivos de `js/questions/` (uno por combinación, p. ej. `ia-junior.js`, `claude-lead.js`) añaden el resto con `QUESTIONS.push` mediante un helper local `q(pregunta, opciones, explicación)`. `index.html` carga `questions.js`, luego `js/questions/*.js` y por último `game.js`, que lee `QUESTIONS` directamente. Si creas un archivo nuevo de preguntas, añade su `<script>` en `index.html` antes de `game.js`. Cada pregunta es `{ category: "ia"|"claude", level: "junior"|"mid"|"senior"|"lead", question, options: [4], answer, explanation }`.
  - `question`, `options` y `explanation` se insertan con `innerHTML`, así que pueden llevar `<code>…</code>`. No escribas un `<` literal en el texto.
  - Por convención `answer` es siempre `0` (la opción correcta va primera), porque `game.js` baraja las opciones en cada partida.
  - Hay 100 preguntas por cada combinación de categoría y nivel (800 en total), y una partida tiene 10 preguntas al azar (`QUESTIONS_PER_GAME`). Con menos de 10, esa combinación daría partidas más cortas. En "Mixto" se juntan ambas categorías del nivel elegido. No repitas preguntas ya existentes.
- `js/game.js` es una IIFE que gestiona el estado (`category`, `level`, `round`, `score`…) y alterna tres pantallas (`#screen-start`, `#screen-question`, `#screen-end`) activando la clase `.active`. Al principio del archivo están las constantes de reglas (tiempo, puntos) y los nombres que se muestran (`CATEGORY_NAMES`, `LEVEL_NAMES`). Si añades un nivel o una categoría, actualiza esos mapas y los botones `data-level`/`data-category` de `index.html`.
- Puntuación: 100 por acierto más 5 por cada segundo restante (20 s por pregunta). Agotar el tiempo cuenta como fallo.
- Comodín 50/50 (`#btn-fifty`, `useFiftyFifty()` en `game.js`): elimina dos opciones incorrectas al azar (clase `.removed`). Hay `LIFELINES_PER_GAME = 2` por partida, como máximo uno por pregunta, y se desactiva al responder. No penaliza la puntuación.
- Récord: hay uno solo, global, en `localStorage` con la clave `gaime-record`. Conserva el nombre antiguo a propósito para no perder récords anteriores.
- `css/styles.css`: los colores están en variables de `:root`, con acento naranja `--accent`. El logo es `TRIV<span>IA</span>`, con "IA" coloreado.
