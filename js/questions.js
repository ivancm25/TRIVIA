// Banco de preguntas de TRIVIA.
// Formato: { category: "ia" | "claude", level: "junior" | "mid" | "senior" | "lead",
//            question, options: [4 textos], answer: índice correcto, explanation }
// Para añadir preguntas, copia un objeto y modifícalo. Las opciones se barajan al jugar.

const QUESTIONS = [
  // ═════════════════════════ IA GENERAL ═════════════════════════

  // ───── IA · Junior ─────
  {
    category: "ia", level: "junior",
    question: "¿Qué significa LLM?",
    options: ["Large Language Model", "Linear Learning Machine", "Long Logic Memory", "Language Learning Module"],
    answer: 0,
    explanation: "Un LLM (Large Language Model) es un modelo de lenguaje entrenado con enormes cantidades de texto."
  },
  {
    category: "ia", level: "junior",
    question: "¿Qué es un «token» en un modelo de lenguaje?",
    options: ["Un fragmento de texto (palabra o parte de ella) que procesa el modelo", "Una clave de API", "Una criptomoneda para pagar el modelo", "Un tipo de neurona"],
    answer: 0,
    explanation: "Los modelos dividen el texto en tokens; el coste y los límites de contexto se miden en tokens."
  },
  {
    category: "ia", level: "junior",
    question: "¿Cómo se llama cuando una IA inventa datos falsos con total seguridad?",
    options: ["Alucinación", "Sobreajuste", "Gradiente", "Overclocking"],
    answer: 0,
    explanation: "Una «alucinación» es una respuesta plausible pero incorrecta o inventada. Por eso conviene verificar."
  },
  {
    category: "ia", level: "junior",
    question: "¿Qué es el «prompt engineering»?",
    options: ["Diseñar bien las instrucciones que se dan al modelo", "Construir servidores para IA", "Fabricar chips", "Programar en ensamblador"],
    answer: 0,
    explanation: "Instrucciones claras, contexto y ejemplos mejoran mucho la calidad de las respuestas."
  },
  {
    category: "ia", level: "junior",
    question: "¿Qué empresa desarrolla los modelos Claude?",
    options: ["Anthropic", "OpenAI", "Google DeepMind", "Meta"],
    answer: 0,
    explanation: "Claude es la familia de modelos de Anthropic."
  },
  {
    category: "ia", level: "junior",
    question: "¿Qué tipo de aprendizaje usa datos etiquetados con la respuesta correcta?",
    options: ["Supervisado", "No supervisado", "Por refuerzo", "Federado"],
    answer: 0,
    explanation: "En el aprendizaje supervisado cada ejemplo viene con su etiqueta o resultado esperado."
  },
  {
    category: "ia", level: "junior",
    question: "¿Qué es un modelo «multimodal»?",
    options: ["Uno que puede procesar varios tipos de datos, como texto e imágenes", "Uno que funciona en varios idiomas", "Uno que se ejecuta en varios ordenadores", "Uno con varios modos de color"],
    answer: 0,
    explanation: "Los modelos multimodales entienden (y a veces generan) texto, imágenes, audio, etc."
  },
  {
    category: "ia", level: "junior",
    question: "¿Qué hace la «IA generativa»?",
    options: ["Crea contenido nuevo: texto, imágenes, código, audio…", "Solo clasifica datos en categorías", "Genera electricidad para los servidores", "Repara hardware automáticamente"],
    answer: 0,
    explanation: "La IA generativa produce contenido original a partir de lo aprendido en su entrenamiento."
  },
  {
    category: "ia", level: "junior",
    question: "¿Qué es el «machine learning» (aprendizaje automático)?",
    options: ["Que un sistema aprenda patrones a partir de datos en lugar de programar cada regla", "Fabricar máquinas con robots", "Aprender a usar el ordenador", "Un lenguaje de programación"],
    answer: 0,
    explanation: "En machine learning el modelo ajusta sus parámetros a partir de ejemplos."
  },
  {
    category: "ia", level: "junior",
    question: "¿Cuál es una buena costumbre al usar respuestas de una IA?",
    options: ["Revisar y contrastar la información importante", "Creérselo todo sin comprobar", "No darle nunca contexto", "Usarla solo de noche"],
    answer: 0,
    explanation: "Los modelos pueden equivocarse; verificar lo crítico es parte del uso responsable."
  },

  // ───── IA · Mid ─────
  {
    category: "ia", level: "mid",
    question: "¿Qué es la «ventana de contexto» de un modelo?",
    options: ["La cantidad máxima de tokens que puede tener en cuenta a la vez", "La ventana del navegador donde se usa", "El tiempo máximo de respuesta", "El número de usuarios simultáneos"],
    answer: 0,
    explanation: "La ventana de contexto limita cuánto texto (prompt + conversación + respuesta) puede considerar el modelo."
  },
  {
    category: "ia", level: "mid",
    question: "¿Qué arquitectura de red neuronal está detrás de la mayoría de LLM actuales?",
    options: ["Transformer", "Perceptrón simple", "Red de Hopfield", "Árbol de decisión"],
    answer: 0,
    explanation: "El Transformer (2017, «Attention Is All You Need») se basa en el mecanismo de atención."
  },
  {
    category: "ia", level: "mid",
    question: "¿Qué controla el parámetro «temperatura» al generar texto?",
    options: ["Lo aleatorio o creativo de las respuestas", "La velocidad del servidor", "El idioma de la respuesta", "La longitud máxima"],
    answer: 0,
    explanation: "Temperatura baja = respuestas más deterministas; alta = más variadas y creativas."
  },
  {
    category: "ia", level: "mid",
    question: "¿Qué es el «fine-tuning»?",
    options: ["Reentrenar un modelo ya entrenado con datos específicos", "Ajustar el volumen del asistente de voz", "Escribir prompts más cortos", "Borrar la memoria del modelo"],
    answer: 0,
    explanation: "El fine-tuning especializa un modelo preentrenado para una tarea o estilo concreto."
  },
  {
    category: "ia", level: "mid",
    question: "En aprendizaje automático, ¿qué es el «sobreajuste» (overfitting)?",
    options: ["Memorizar los datos de entrenamiento y generalizar mal a datos nuevos", "Entrenar demasiado rápido", "Usar demasiadas GPUs", "Que el modelo sea demasiado pequeño"],
    answer: 0,
    explanation: "Un modelo sobreajustado funciona muy bien en entrenamiento pero mal con ejemplos que no ha visto."
  },
  {
    category: "ia", level: "mid",
    question: "¿Qué es un «agente» de IA?",
    options: ["Un sistema que usa un modelo para decidir y ejecutar acciones con herramientas hasta lograr un objetivo", "Un comercial que vende IA", "Un antivirus", "Un chatbot que solo responde con texto fijo"],
    answer: 0,
    explanation: "Los agentes encadenan razonamiento y uso de herramientas (leer archivos, ejecutar comandos, buscar…) de forma autónoma."
  },
  {
    category: "ia", level: "mid",
    question: "¿Qué es el «few-shot prompting»?",
    options: ["Incluir algunos ejemplos resueltos en el prompt para guiar al modelo", "Hacer pocas preguntas al día", "Entrenar con pocas GPUs", "Limitar la respuesta a pocas palabras"],
    answer: 0,
    explanation: "Dar 2-5 ejemplos de entrada/salida ayuda al modelo a imitar el formato y el criterio deseados."
  },
  {
    category: "ia", level: "mid",
    question: "¿Para qué sirve el «system prompt»?",
    options: ["Fijar el rol, el tono y las reglas generales del modelo en una conversación", "Arrancar el sistema operativo", "Mostrar errores del sistema", "Guardar la contraseña del usuario"],
    answer: 0,
    explanation: "El system prompt da instrucciones de alto nivel que se aplican a toda la conversación."
  },
  {
    category: "ia", level: "mid",
    question: "¿Qué diferencia hay entre «entrenamiento» e «inferencia»?",
    options: ["Entrenar ajusta los pesos del modelo; inferir es usarlo para generar respuestas", "Son lo mismo", "La inferencia es siempre más cara que el entrenamiento", "El entrenamiento ocurre cada vez que le escribes"],
    answer: 0,
    explanation: "Al chatear con un modelo haces inferencia: sus pesos no cambian con tu conversación."
  },
  {
    category: "ia", level: "mid",
    question: "¿Qué son los «parámetros» de un modelo de IA?",
    options: ["Los pesos numéricos internos que el modelo aprende al entrenar", "Las opciones del menú de configuración", "El número de usuarios", "Las preguntas que se le hacen"],
    answer: 0,
    explanation: "Los LLM tienen miles de millones de parámetros que codifican lo aprendido."
  },

  // ───── IA · Senior ─────
  {
    category: "ia", level: "senior",
    question: "¿Qué es RAG (Retrieval-Augmented Generation)?",
    options: ["Buscar documentos relevantes y dárselos al modelo para que responda con ellos", "Un tipo de GPU", "Un método para comprimir modelos", "Un lenguaje de programación para IA"],
    answer: 0,
    explanation: "RAG combina búsqueda de información con generación, reduciendo alucinaciones y aportando datos actualizados."
  },
  {
    category: "ia", level: "senior",
    question: "¿Qué son los «embeddings»?",
    options: ["Representaciones numéricas (vectores) del significado de un texto", "Vídeos incrustados en una web", "Errores del modelo", "Contraseñas cifradas"],
    answer: 0,
    explanation: "Los embeddings permiten comparar significados por cercanía entre vectores; se usan mucho en búsqueda semántica."
  },
  {
    category: "ia", level: "senior",
    question: "¿Qué hace el mecanismo de «atención» (attention) en un Transformer?",
    options: ["Pondera qué otros tokens son relevantes para interpretar cada token", "Avisa al usuario cuando el modelo falla", "Reduce el consumo eléctrico", "Ordena alfabéticamente las palabras"],
    answer: 0,
    explanation: "La self-attention permite que cada token «mire» al resto del contexto y pese su importancia."
  },
  {
    category: "ia", level: "senior",
    question: "¿Qué es RLHF?",
    options: ["Aprendizaje por refuerzo a partir de feedback humano", "Un formato de archivo de modelos", "Una red neuronal recurrente", "Un benchmark de velocidad"],
    answer: 0,
    explanation: "RLHF ajusta el modelo usando preferencias humanas sobre sus respuestas para hacerlo más útil y seguro."
  },
  {
    category: "ia", level: "senior",
    question: "¿Qué consigue la «cuantización» de un modelo?",
    options: ["Reducir memoria y coste usando menos bits por peso, con poca pérdida de calidad", "Aumentar el número de parámetros", "Traducir el modelo a otro idioma", "Hacerlo más creativo"],
    answer: 0,
    explanation: "Pasar de 16 a 8 o 4 bits por peso permite ejecutar modelos grandes en hardware más modesto."
  },
  {
    category: "ia", level: "senior",
    question: "¿Qué es el «chain-of-thought»?",
    options: ["Que el modelo razone paso a paso antes de dar la respuesta final", "Una cadena de bloques para IA", "Encadenar varios modelos en serie obligatoriamente", "Un tipo de base de datos"],
    answer: 0,
    explanation: "Razonar en pasos intermedios suele mejorar los resultados en problemas complejos."
  },
  {
    category: "ia", level: "senior",
    question: "¿Para qué se usa una «base de datos vectorial»?",
    options: ["Almacenar embeddings y buscar los más similares rápidamente", "Guardar imágenes vectoriales SVG", "Sustituir a SQL en cualquier caso", "Entrenar modelos desde cero"],
    answer: 0,
    explanation: "Es una pieza típica de RAG: encuentra los fragmentos más cercanos semánticamente a una consulta."
  },
  {
    category: "ia", level: "senior",
    question: "¿Qué es el «tool use» (o function calling) en un LLM?",
    options: ["Que el modelo solicite ejecutar funciones externas con argumentos estructurados", "Que el modelo instale programas por su cuenta", "Una herramienta para dibujar", "Un plugin del navegador"],
    answer: 0,
    explanation: "El modelo decide qué herramienta usar y con qué parámetros; la aplicación la ejecuta y le devuelve el resultado."
  },
  {
    category: "ia", level: "senior",
    question: "¿Qué ventaja aporta el «prompt caching»?",
    options: ["Reutilizar partes repetidas del prompt para reducir coste y latencia", "Guardar las respuestas para siempre", "Evitar que el modelo alucine", "Aumentar la ventana de contexto"],
    answer: 0,
    explanation: "Si un prefijo largo (instrucciones, documentos) se repite, cachearlo abarata y acelera las peticiones."
  },
  {
    category: "ia", level: "senior",
    question: "¿Qué es BPE (Byte Pair Encoding) en el contexto de los LLM?",
    options: ["Un método de tokenización que une los pares de símbolos más frecuentes", "Un algoritmo de cifrado", "Un formato de compresión de vídeo", "Un protocolo de red"],
    answer: 0,
    explanation: "BPE y sus variantes crean un vocabulario de subpalabras que equilibra tamaño y cobertura."
  },

  // ───── IA · Lead ─────
  {
    category: "ia", level: "lead",
    question: "¿Qué son las «evals» al llevar un sistema con LLM a producción?",
    options: ["Conjuntos de pruebas que miden la calidad del sistema de forma repetible", "Valoraciones de los empleados", "Facturas del proveedor de IA", "Copias de seguridad del modelo"],
    answer: 0,
    explanation: "Sin evals no puedes saber si un cambio de prompt o de modelo mejora o empeora el sistema."
  },
  {
    category: "ia", level: "lead",
    question: "¿Qué es una «prompt injection»?",
    options: ["Contenido malicioso que intenta que el modelo ignore sus instrucciones originales", "Inyectar más GPUs al servidor", "Una técnica para acelerar prompts", "Un error de sintaxis en JSON"],
    answer: 0,
    explanation: "Es un riesgo clave en agentes que leen webs, correos o documentos no confiables."
  },
  {
    category: "ia", level: "lead",
    question: "¿Qué enfoque sigue el Reglamento Europeo de IA (AI Act)?",
    options: ["Clasificar los sistemas por nivel de riesgo, con obligaciones proporcionales", "Prohibir toda la IA generativa", "Regular solo a empresas estadounidenses", "Aplicar las mismas reglas a cualquier IA"],
    answer: 0,
    explanation: "Distingue riesgo inaceptable, alto, limitado y mínimo, además de obligaciones para modelos de propósito general."
  },
  {
    category: "ia", level: "lead",
    question: "¿Qué es la «Constitutional AI» de Anthropic?",
    options: ["Entrenar al modelo para criticar y mejorar sus respuestas según un conjunto de principios", "Una IA que redacta constituciones", "Una ley sobre IA", "Un modelo exclusivo para gobiernos"],
    answer: 0,
    explanation: "Usa principios explícitos y feedback generado por IA para alinear el comportamiento del modelo."
  },
  {
    category: "ia", level: "lead",
    question: "¿Qué es la «destilación» de modelos?",
    options: ["Entrenar un modelo pequeño para imitar a uno grande", "Eliminar datos duplicados", "Borrar parámetros al azar", "Cifrar el modelo"],
    answer: 0,
    explanation: "Permite obtener modelos más baratos y rápidos que conservan buena parte de la calidad del original."
  },
  {
    category: "ia", level: "lead",
    question: "¿Qué caracteriza a una arquitectura «Mixture of Experts» (MoE)?",
    options: ["Solo una parte de los parámetros (algunos «expertos») se activa por token", "Varias personas expertas revisan cada respuesta", "Mezcla modelos de distintas empresas", "Usa un experto humano como juez"],
    answer: 0,
    explanation: "MoE permite modelos con muchos parámetros totales pero un coste de inferencia menor."
  },
  {
    category: "ia", level: "lead",
    question: "Para un proceso de alto impacto (p. ej. decisiones sobre clientes), ¿qué diseño es más recomendable?",
    options: ["Human-in-the-loop: la IA propone y una persona revisa y decide", "Automatizarlo todo sin supervisión", "No registrar las decisiones", "Dejar que el modelo elija sus propias reglas"],
    answer: 0,
    explanation: "La supervisión humana reduce riesgos, mejora la trazabilidad y facilita el cumplimiento normativo."
  },
  {
    category: "ia", level: "lead",
    question: "Una tarea sencilla y de alto volumen funciona bien con un modelo pequeño. ¿Qué conviene hacer?",
    options: ["Usar el modelo pequeño y reservar el grande para casos complejos", "Usar siempre el modelo más grande", "Cambiar de modelo cada día", "Eliminar las evals para ahorrar"],
    answer: 0,
    explanation: "Elegir el modelo según la tarea optimiza coste y latencia; las evals confirman que la calidad se mantiene."
  },
  {
    category: "ia", level: "lead",
    question: "¿Cuál es una buena práctica de privacidad al integrar un LLM en la empresa?",
    options: ["Minimizar y anonimizar los datos sensibles y revisar las políticas de retención del proveedor", "Enviar todos los datos de clientes por si acaso", "Compartir las claves de API en el repositorio", "Desactivar los registros de acceso"],
    answer: 0,
    explanation: "Gobernanza de datos, minimización y contratos claros son responsabilidad del liderazgo técnico."
  },
  {
    category: "ia", level: "lead",
    question: "¿Por qué hay que tomar con cautela los resultados de benchmarks públicos?",
    options: ["Pueden estar contaminados (los datos de test aparecen en el entrenamiento) y no reflejar tu caso de uso", "Porque siempre son falsos", "Porque solo miden la velocidad", "No hay motivo, son definitivos"],
    answer: 0,
    explanation: "Lo que importa es el rendimiento en tus tareas: complementa los benchmarks con evals propias."
  },

  // ═════════════════════════ CLAUDE CODE ═════════════════════════

  // ───── Claude Code · Junior ─────
  {
    category: "claude", level: "junior",
    question: "¿Qué es Claude Code?",
    options: ["Una herramienta agéntica de programación de Anthropic que trabaja en tu terminal y proyecto", "Un editor de texto de Microsoft", "Un lenguaje de programación", "Un compilador de C++"],
    answer: 0,
    explanation: "Claude Code lee tu código, edita archivos y ejecuta comandos; está en CLI, escritorio, web e IDEs."
  },
  {
    category: "claude", level: "junior",
    question: "¿Qué archivo guarda instrucciones y contexto del proyecto que Claude Code lee automáticamente?",
    options: ["<code>CLAUDE.md</code>", "<code>package.json</code>", "<code>.gitignore</code>", "<code>README.txt</code>"],
    answer: 0,
    explanation: "<code>CLAUDE.md</code> contiene convenciones, comandos y notas del proyecto que Claude carga al empezar."
  },
  {
    category: "claude", level: "junior",
    question: "¿Qué comando genera un <code>CLAUDE.md</code> inicial analizando tu proyecto?",
    options: ["<code>/init</code>", "<code>/start</code>", "<code>/new</code>", "<code>/setup</code>"],
    answer: 0,
    explanation: "<code>/init</code> examina el código y crea un <code>CLAUDE.md</code> con la documentación básica."
  },
  {
    category: "claude", level: "junior",
    question: "¿Qué hace el comando <code>/clear</code>?",
    options: ["Borra el historial de la conversación para empezar de cero", "Borra todos los archivos del proyecto", "Limpia la caché de npm", "Desinstala Claude Code"],
    answer: 0,
    explanation: "<code>/clear</code> reinicia la conversación; útil al cambiar de tarea para no arrastrar contexto."
  },
  {
    category: "claude", level: "junior",
    question: "¿Qué comando muestra la ayuda y los comandos disponibles?",
    options: ["<code>/help</code>", "<code>/info</code>", "<code>/man</code>", "<code>/?</code>"],
    answer: 0,
    explanation: "<code>/help</code> lista los comandos y opciones de Claude Code."
  },
  {
    category: "claude", level: "junior",
    question: "¿Cuál es una buena práctica al pedir cambios a Claude Code?",
    options: ["Dar contexto claro, objetivos concretos y revisar los cambios propuestos", "Pedirlo todo en una sola palabra", "No revisar nunca el código generado", "Desactivar el control de versiones"],
    answer: 0,
    explanation: "Peticiones específicas + revisión (y git para poder deshacer) dan los mejores resultados."
  },
  {
    category: "claude", level: "junior",
    question: "¿Qué comando escribes en la terminal para iniciar Claude Code?",
    options: ["<code>claude</code>", "<code>anthropic start</code>", "<code>code --ai</code>", "<code>npm run claude</code>"],
    answer: 0,
    explanation: "Ejecutando <code>claude</code> dentro de la carpeta del proyecto se abre una sesión interactiva."
  },
  {
    category: "claude", level: "junior",
    question: "¿Qué tecla interrumpe a Claude mientras está trabajando?",
    options: ["<code>Esc</code>", "<code>F1</code>", "<code>Tab</code>", "<code>Supr</code>"],
    answer: 0,
    explanation: "<code>Esc</code> detiene la acción en curso para que puedas corregir el rumbo."
  },
  {
    category: "claude", level: "junior",
    question: "Antes de editar archivos o ejecutar comandos, ¿qué hace Claude Code por defecto?",
    options: ["Pide permiso al usuario", "Lo hace sin avisar nunca", "Reinicia el ordenador", "Envía un correo al administrador"],
    answer: 0,
    explanation: "El sistema de permisos te deja aprobar cada acción o autorizar ciertas acciones de forma permanente."
  },
  {
    category: "claude", level: "junior",
    question: "¿Por qué es recomendable usar git en un proyecto con Claude Code?",
    options: ["Para ver qué ha cambiado y poder deshacer cambios fácilmente", "Porque Claude Code no funciona sin GitHub", "Para que el código vaya más rápido", "No aporta nada"],
    answer: 0,
    explanation: "Con commits frecuentes revisas los diffs y vuelves atrás si algo no te convence."
  },

  // ───── Claude Code · Mid ─────
  {
    category: "claude", level: "mid",
    question: "¿Para qué sirve <code>/compact</code>?",
    options: ["Resume la conversación para liberar espacio en el contexto", "Comprime el proyecto en un .zip", "Minifica el código JavaScript", "Reduce el tamaño de la ventana"],
    answer: 0,
    explanation: "<code>/compact</code> condensa el historial en un resumen, manteniendo lo importante y ahorrando tokens."
  },
  {
    category: "claude", level: "mid",
    question: "¿Qué muestra el comando <code>/context</code>?",
    options: ["Cuánto de la ventana de contexto se está usando y en qué", "El contexto histórico de la IA", "Los archivos abiertos en el IDE", "La versión de Node.js"],
    answer: 0,
    explanation: "<code>/context</code> desglosa el uso de tokens: prompt del sistema, herramientas, mensajes, espacio libre…"
  },
  {
    category: "claude", level: "mid",
    question: "¿Qué hace el «plan mode» de Claude Code?",
    options: ["Investiga y propone un plan sin modificar archivos hasta que lo apruebes", "Planifica reuniones en tu calendario", "Ejecuta todo sin pedir permiso", "Calcula el coste del proyecto"],
    answer: 0,
    explanation: "En plan mode Claude solo hace acciones de lectura y te presenta un plan para aprobar antes de editar."
  },
  {
    category: "claude", level: "mid",
    question: "En el prompt de Claude Code, ¿qué hace empezar una línea con <code>!</code>?",
    options: ["Ejecuta directamente un comando de shell", "Marca el mensaje como urgente", "Cancela la tarea actual", "Activa el modo silencioso"],
    answer: 0,
    explanation: "Con <code>!</code> ejecutas un comando (p. ej. <code>! git status</code>) y su salida queda en la conversación."
  },
  {
    category: "claude", level: "mid",
    question: "¿Cómo haces referencia a un archivo concreto en tu mensaje?",
    options: ["Escribiendo <code>@</code> seguido de la ruta del archivo", "Con <code>#archivo</code>", "Arrastrando el monitor", "No se puede"],
    answer: 0,
    explanation: "<code>@ruta/al/archivo</code> añade ese archivo al contexto de forma explícita."
  },
  {
    category: "claude", level: "mid",
    question: "¿Qué atajo alterna entre los modos de permisos (incluido plan mode)?",
    options: ["<code>Shift+Tab</code>", "<code>Ctrl+Z</code>", "<code>Alt+F4</code>", "<code>Ctrl+P</code>"],
    answer: 0,
    explanation: "<code>Shift+Tab</code> cambia entre modo normal, aceptar ediciones automáticamente y plan mode."
  },
  {
    category: "claude", level: "mid",
    question: "¿Qué comando permite cambiar el modelo de Claude que usa la sesión?",
    options: ["<code>/model</code>", "<code>/switch</code>", "<code>/engine</code>", "<code>/brain</code>"],
    answer: 0,
    explanation: "<code>/model</code> te deja elegir entre los modelos disponibles según la tarea."
  },
  {
    category: "claude", level: "mid",
    question: "¿Cómo continúas la conversación más reciente al volver a abrir Claude Code?",
    options: ["<code>claude --continue</code> (o <code>-c</code>)", "<code>claude --again</code>", "<code>claude --undo</code>", "No es posible"],
    answer: 0,
    explanation: "<code>--continue</code> retoma la última sesión; <code>/resume</code> te deja elegir una anterior."
  },
  {
    category: "claude", level: "mid",
    question: "¿Qué hace <code>claude -p \"…\"</code>?",
    options: ["Ejecuta una petición en modo no interactivo e imprime el resultado", "Imprime el proyecto en papel", "Abre el modo presentación", "Pausa Claude Code"],
    answer: 0,
    explanation: "El modo «print» es ideal para scripts y pipelines: <code>cat log.txt | claude -p \"resume los errores\"</code>."
  },
  {
    category: "claude", level: "mid",
    question: "¿Qué comando abre los archivos de memoria (<code>CLAUDE.md</code>) para editarlos?",
    options: ["<code>/memory</code>", "<code>/notes</code>", "<code>/edit-md</code>", "<code>/remember</code>"],
    answer: 0,
    explanation: "<code>/memory</code> te lleva a los archivos de memoria del usuario o del proyecto."
  },

  // ───── Claude Code · Senior ─────
  {
    category: "claude", level: "senior",
    question: "¿Qué son los «hooks» en Claude Code?",
    options: ["Comandos que se ejecutan automáticamente ante eventos, como antes o después de usar una herramienta", "Ganchos para colgar ventanas", "Funciones de React", "Atajos de teclado"],
    answer: 0,
    explanation: "Los hooks se configuran en <code>settings.json</code> y los ejecuta el propio programa (p. ej. formatear tras cada edición)."
  },
  {
    category: "claude", level: "senior",
    question: "¿Qué es MCP (Model Context Protocol)?",
    options: ["Un protocolo abierto para conectar Claude con herramientas y fuentes de datos externas", "Un formato de imagen", "Un modelo de Claude más pequeño", "Un gestor de paquetes"],
    answer: 0,
    explanation: "Con servidores MCP, Claude Code puede usar bases de datos, APIs, navegadores, gestores de tareas, etc."
  },
  {
    category: "claude", level: "senior",
    question: "¿Qué son los «subagentes» en Claude Code?",
    options: ["Instancias especializadas que Claude lanza para tareas concretas con su propio contexto", "Usuarios invitados al proyecto", "Procesos en segundo plano de Windows", "Plugins de pago"],
    answer: 0,
    explanation: "Los subagentes (p. ej. de exploración o planificación) trabajan aparte y devuelven solo el resultado."
  },
  {
    category: "claude", level: "senior",
    question: "¿Dónde se configuran permisos, hooks y variables de entorno de Claude Code?",
    options: ["En <code>settings.json</code>", "En el registro de Windows", "En <code>.bashrc</code> exclusivamente", "En <code>index.html</code>"],
    answer: 0,
    explanation: "Hay <code>settings.json</code> de usuario (<code>~/.claude</code>) y de proyecto (<code>.claude/</code>)."
  },
  {
    category: "claude", level: "senior",
    question: "¿Qué son las «skills» en Claude Code?",
    options: ["Paquetes de instrucciones (y recursos) que Claude carga para un tipo de tarea concreto", "Niveles de experiencia del usuario", "Logros desbloqueables", "Extensiones de Chrome"],
    answer: 0,
    explanation: "Una skill empaqueta un flujo de trabajo (p. ej. crear un .docx o revisar código) y se invoca cuando encaja."
  },
  {
    category: "claude", level: "senior",
    question: "¿Dónde se crean comandos slash personalizados para un proyecto?",
    options: ["Como archivos Markdown en <code>.claude/commands/</code>", "En <code>node_modules</code>", "En el registro del sistema", "Solo se pueden pedir a Anthropic"],
    answer: 0,
    explanation: "Cada <code>.md</code> se convierte en un comando <code>/nombre</code> que todo el equipo puede usar."
  },
  {
    category: "claude", level: "senior",
    question: "¿Qué comando añade un servidor MCP desde la terminal?",
    options: ["<code>claude mcp add</code>", "<code>npm install mcp</code>", "<code>claude plugin mcp</code>", "<code>mcp --connect claude</code>"],
    answer: 0,
    explanation: "<code>claude mcp add</code> registra un servidor MCP; <code>claude mcp list</code> muestra los configurados."
  },
  {
    category: "claude", level: "senior",
    question: "Un hook <code>PreToolUse</code> quiere bloquear una acción. ¿Cómo lo indica?",
    options: ["Saliendo con código de salida 2", "Imprimiendo «STOP» en mayúsculas", "Borrando <code>settings.json</code>", "Cerrando la terminal"],
    answer: 0,
    explanation: "El código de salida 2 bloquea la herramienta y devuelve el mensaje de error a Claude para que lo tenga en cuenta."
  },
  {
    category: "claude", level: "senior",
    question: "¿Para qué sirve <code>.claude/settings.local.json</code>?",
    options: ["Para ajustes personales del proyecto que no se suben al repositorio", "Para la configuración global de la empresa", "Para guardar las conversaciones", "Para los tokens de facturación"],
    answer: 0,
    explanation: "<code>settings.json</code> se comparte con el equipo; <code>settings.local.json</code> es solo tuyo."
  },
  {
    category: "claude", level: "senior",
    question: "¿Qué significa una regla de permisos como <code>Bash(npm run test:*)</code> en <code>allow</code>?",
    options: ["Permite ejecutar sin preguntar los comandos que empiecen por <code>npm run test:</code>", "Bloquea todos los tests", "Instala npm automáticamente", "Ejecuta los tests en cada mensaje"],
    answer: 0,
    explanation: "Las reglas allow/deny con patrones reducen interrupciones sin abrir permisos de más."
  },

  // ───── Claude Code · Lead ─────
  {
    category: "claude", level: "lead",
    question: "¿Cuál es la forma más eficaz de que todo el equipo comparta convenciones con Claude Code?",
    options: ["Versionar <code>CLAUDE.md</code> y <code>.claude/settings.json</code> en el repositorio", "Que cada persona se lo explique de memoria en cada sesión", "Enviar las reglas por correo", "Desactivar la memoria"],
    answer: 0,
    explanation: "Al estar en el repo, las reglas, permisos y comandos del proyecto son iguales para todo el equipo."
  },
  {
    category: "claude", level: "lead",
    question: "¿Qué archivo de proyecto sirve para compartir la configuración de servidores MCP con el equipo?",
    options: ["<code>.mcp.json</code>", "<code>mcp.lock</code>", "<code>docker-compose.yml</code>", "<code>.env</code>"],
    answer: 0,
    explanation: "Los servidores MCP con alcance de proyecto se guardan en <code>.mcp.json</code> en la raíz del repo."
  },
  {
    category: "claude", level: "lead",
    question: "¿Qué configuración tiene prioridad sobre la de usuario y la de proyecto en una organización?",
    options: ["La configuración gestionada (managed) de la empresa", "La última que se editó", "La del <code>README</code>", "Ninguna, se ignoran entre sí"],
    answer: 0,
    explanation: "Las políticas gestionadas permiten a la organización imponer reglas que nadie puede saltarse localmente."
  },
  {
    category: "claude", level: "lead",
    question: "¿Cuándo es aceptable usar <code>--dangerously-skip-permissions</code>?",
    options: ["Solo en entornos aislados (contenedores o sandbox) sin acceso a datos sensibles", "Siempre, para ir más rápido", "En producción, para automatizar despliegues", "En el portátil personal con todas las credenciales"],
    answer: 0,
    explanation: "Sin permisos, Claude puede ejecutar cualquier cosa: hazlo solo donde un error no pueda causar daños."
  },
  {
    category: "claude", level: "lead",
    question: "¿Qué técnica permite tener varias sesiones de Claude trabajando en paralelo en el mismo repo sin pisarse?",
    options: ["Usar git worktrees, uno por sesión", "Abrir el mismo archivo en varias ventanas", "Desactivar git", "Usar una sola rama para todo"],
    answer: 0,
    explanation: "Cada worktree es un directorio con su propia rama: las sesiones trabajan aisladas y luego se integra."
  },
  {
    category: "claude", level: "lead",
    question: "¿Cómo se integra Claude Code en un pipeline de CI?",
    options: ["Con el modo no interactivo (<code>claude -p</code>) y salida estructurada, p. ej. <code>--output-format json</code>", "Solo manualmente desde un portátil", "No se puede automatizar", "Abriendo una sesión interactiva en el servidor"],
    answer: 0,
    explanation: "El modo headless permite revisiones, triaje o generación de cambios dentro de pipelines y GitHub Actions."
  },
  {
    category: "claude", level: "lead",
    question: "¿Qué ofrece el Claude Agent SDK?",
    options: ["Construir agentes propios con el mismo motor de herramientas y bucle agéntico de Claude Code", "Un editor visual de diapositivas", "Un kit de hardware", "Un antivirus para IA"],
    answer: 0,
    explanation: "Permite crear agentes a medida (soporte, revisión, automatización) reutilizando la infraestructura de Claude Code."
  },
  {
    category: "claude", level: "lead",
    question: "Claude Code va a leer webs o issues externos. ¿Qué riesgo debe gestionar el equipo?",
    options: ["Prompt injection: instrucciones maliciosas ocultas en ese contenido", "Que el monitor se queme", "Que se agote la batería", "Ninguno"],
    answer: 0,
    explanation: "Limitar permisos, revisar acciones sensibles y aislar entornos mitiga el riesgo."
  },
  {
    category: "claude", level: "lead",
    question: "En una sesión larga y compleja, ¿qué estrategia ayuda a mantener calidad y coste bajo control?",
    options: ["Delegar exploraciones a subagentes y usar <code>/compact</code> o <code>/clear</code> entre tareas", "Pegar todo el repositorio en un mensaje", "No cerrar nunca la sesión", "Repetir la misma pregunta muchas veces"],
    answer: 0,
    explanation: "Un contexto limpio y enfocado da mejores respuestas y consume menos tokens."
  },
  {
    category: "claude", level: "lead",
    question: "¿Cuál es la política más sensata para el código generado con Claude Code en un equipo?",
    options: ["Pasa por el mismo proceso de revisión, tests y CI que cualquier otro código", "Se mergea directamente a main", "No necesita tests", "Solo lo revisa la propia IA"],
    answer: 0,
    explanation: "La responsabilidad sigue siendo del equipo: revisión humana y tests garantizan la calidad."
  }
];
