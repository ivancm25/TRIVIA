# TRIVIA

Trivial web sobre **Inteligencia Artificial** y el uso de **Claude Code**.

Creado por **Iván Cuiñas**.

🎮 **Juega online:** https://ivancm25.github.io/TRIVIA/

## Cómo jugar
1. Abre `index.html` en el navegador (no necesita instalación ni servidor).
2. Elige categoría: IA general, Claude Code o Mixto.
3. Elige nivel: Junior, Mid, Senior o Lead (de más fácil a más difícil).
4. Responde 10 preguntas elegidas al azar entre 100 de cada categoría y nivel; tienes 20 segundos para cada una.
5. ¿Dudas? Usa el comodín **🎯 50/50** para eliminar dos respuestas incorrectas. Tienes 2 por partida.
6. Cada acierto da 100 puntos + 5 por segundo restante. Tu récord se guarda en el navegador.

## Estructura
- `index.html` – pantallas de inicio, pregunta y resultado
- `css/styles.css` – estilos
- `js/questions.js` – banco de preguntas original
- `js/questions/` – más preguntas, un archivo por categoría y nivel (800 en total)
- `js/game.js` – lógica del juego

## Añadir preguntas
Lo más sencillo es añadir una línea en el archivo de su categoría y nivel dentro de `js/questions/` (por ejemplo, `ia-junior.js`):

```js
q("¿Pregunta?", ["Correcta", "Opción B", "Opción C", "Opción D"], "Explicación que se muestra tras responder.");
```

También puedes añadir un objeto al array `QUESTIONS` en `js/questions.js`:

```js
{
  category: "ia",            // "ia" o "claude"
  level: "junior",           // "junior", "mid", "senior" o "lead"
  question: "¿Pregunta?",
  options: ["Correcta", "Opción B", "Opción C", "Opción D"],
  answer: 0,                 // índice de la opción correcta
  explanation: "Explicación que se muestra tras responder."
}
```
Las opciones se barajan automáticamente en cada partida.
