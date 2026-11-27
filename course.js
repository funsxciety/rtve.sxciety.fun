"use strict";

(() => {
  const orderedQuestions = [...QUESTION_BANK].sort((a, b) => a.tema - b.tema);
  const introductions = [
    "Un equipo combina piezas físicas y programas. El procesador ejecuta instrucciones, la memoria conserva el trabajo en curso y el almacenamiento guarda archivos entre encendidos.",
    "El sistema operativo reparte los recursos del equipo entre programas y usuarios. Windows y Ubuntu ofrecen herramientas para gestionar archivos, permisos y procesos y consultar qué ha ocurrido.",
    "Un servidor presta un servicio a otros equipos. En una organización, centralizar identidades, permisos y registros facilita administrar muchos puestos con las mismas reglas.",
    "Una red conecta dispositivos para intercambiar paquetes. La dirección identifica el destino, la máscara delimita la red local y la puerta de enlace permite llegar a otras redes.",
    "Internet conecta redes. Encima funcionan servicios como la web y el correo. Cada protocolo establece cómo se comunican sus participantes.",
    "Soporte empieza por entender qué intentaba hacer la persona y qué ocurrió. El registro reúne síntomas, alcance, pruebas y solución para que otro técnico pueda continuar.",
    "Proteger información exige controlar quién puede leerla, quién puede modificarla y cuándo está disponible. Cada control protege frente a riesgos concretos.",
    "Una base de datos organiza información para consultarla y actualizarla. En el modelo relacional, las tablas representan entidades y las claves permiten relacionarlas.",
    "Un script convierte una secuencia de tareas en instrucciones repetibles. Puede guardar datos en variables, decidir con una condición y recorrer elementos con un bucle.",
    "Intercambiar datos exige acordar cómo se escriben y cómo se interpretan. XML usa elementos, JSON representa objetos y listas y CSV organiza filas y columnas.",
    "Programar consiste en expresar un procedimiento con datos e instrucciones. Las funciones agrupan operaciones reutilizables y las clases describen objetos con estado y comportamiento.",
    "El trabajo de desarrollo incluye escribir, ejecutar, probar y depurar. El control de versiones conserva cambios identificables para comparar o recuperar estados del proyecto.",
    "Virtualizar permite que varios sistemas invitados compartan un equipo físico. El hipervisor les asigna recursos. La recuperación de datos exige prever qué fallos pueden afectar a cada copia.",
    "La nube permite obtener recursos por red bajo demanda. Según el servicio, el proveedor administra la infraestructura, la plataforma de ejecución o la aplicación completa.",
    "Digitalizar convierte una señal en datos. En audio se toman muestras y en vídeo se registran imágenes sucesivas. El códec determina cómo se codifica el contenido y el contenedor cómo se agrupan sus pistas.",
    "Un inventario identifica los activos. Los procedimientos describen tareas repetibles y el registro de cambios permite reconstruir quién hizo qué y cuándo.",
    "Un dato personal permite identificar directa o indirectamente a una persona. Manejarlo en el trabajo exige una finalidad y un acceso autorizado, también cuando aparece en registros o capturas.",
    "Prevenir empieza por identificar el peligro y reducir la exposición. En informática cuentan tanto la ergonomía del puesto como los riesgos de mover equipos, desplazarse o trabajar cerca de instalaciones eléctricas."
  ];
  const examples = [
    "Un puesto de edición pierde el montaje sin guardar tras un corte de luz. El proyecto guardado sigue en el SSD, pero la copia de trabajo que estaba en la RAM se ha perdido.",
    "En un puesto compartido, cada persona inicia sesión con su cuenta. Si una aplicación se bloquea, puedes identificar su proceso y consultar los eventos antes de reiniciar todo el equipo.",
    "Una redacción comparte una carpeta de escaletas. El servidor concede acceso al grupo Redacción y la persona nueva obtiene el permiso al incorporarse al grupo.",
    "Un portátil llega a la impresora por su dirección IP, pero no por su nombre. Ya hay conectividad entre ambos: conviene comprobar cómo se resuelve el nombre.",
    "Al abrir la intranet por HTTPS, el navegador comprueba que el certificado corresponde a ese nombre y que confía en su emisor antes de intercambiar datos.",
    "Una sala de emisión pierde el acceso a un servidor. Soporte registra la hora, el alcance y el impacto, prioriza el servicio afectado y anota qué pruebas realizó antes del escalado.",
    "Una cuenta de consulta puede leer el catálogo, pero no borrar grabaciones. Aunque alguien consiguiera su contraseña, el segundo factor y los permisos limitados reducen el riesgo.",
    "En un inventario, cada fila representa un equipo y cada columna una propiedad. La clave del equipo permite registrar varias reparaciones sin duplicar su ficha.",
    "Para revisar una carpeta cada noche, un script recorre sus archivos, comprueba su tamaño y escribe un aviso si encuentra uno vacío.",
    "Una hoja de inventario cabe en CSV. Para intercambiar una ficha con una lista de reparaciones, JSON permite anidar la lista dentro del objeto del equipo.",
    "Una clase Equipo define los datos comunes y una operación para cambiar de ubicación. El portátil de edición y el servidor de archivo son dos objetos con valores distintos.",
    "Una función falla con una lista vacía. En el IDE, un punto de interrupción permite ver el valor recibido. Una prueba con esa lista comprobará la corrección en futuras versiones.",
    "Un snapshot facilita volver al estado anterior a una actualización. Para recuperar el servicio si se pierde el almacenamiento completo, hace falta una copia independiente que pueda restaurarse.",
    "Una redactora edita un documento compartido en el navegador. Utiliza software como servicio y concede acceso de lectura al colaborador que solo necesita consultarlo.",
    "En una entrevista grabada a 48 kHz se toman 48 000 muestras de audio por segundo y canal. Al exportar el vídeo, el contenedor reúne pistas que pueden utilizar distintos códecs.",
    "Tras sustituir un portátil, soporte registra su identificador, la persona asignada y la fecha. Ese historial permite reconstruir qué equipo estaba en uso durante una incidencia.",
    "Un ticket incluye el teléfono personal de una invitada. Antes de compartir una captura con otro equipo, se oculta ese dato si no hace falta para resolver la incidencia.",
    "En un puesto de montaje se ajustan silla y pantalla y se alternan tareas. Para trasladar una torre pesada, se planifica el recorrido y se utiliza una ayuda adecuada."
  ];
  const dialog = document.querySelector("#course-dialog");
  const panel = document.querySelector("#lesson");
  const theme = document.querySelector("#theme-choice");
  const key = "rtve.curso.v1";
  let data = { guided: { topic: 1, positions: {} }, intensive: { index: 0, errors: [], finished: false } };
  let mode;
  function notice() { document.querySelector("#storage-notice").hidden = false; }
  try { data = JSON.parse(localStorage.getItem(key)) || data; } catch { notice(); }
  function save() { try { localStorage.setItem(key, JSON.stringify(data)); } catch { notice(); } }
  function element(tag, text, parent = panel) {
    const el = document.createElement(tag);
    el.textContent = text;
    parent.append(el);
    return el;
  }
  function button(text, action, primary = false) {
    const el = element("button", text);
    el.className = primary ? "primary-button" : "secondary-button";
    el.onclick = action;
    return el;
  }
  function show(route) {
    mode = route;
    dialog.showModal();
    render();
  }
  function redraw() { save(); render(); }
  function render() {
    panel.replaceChildren();
    const guided = mode === "guided";
    const state = data[mode];
    const all = orderedQuestions;
    const review = !guided && state.index >= all.length;
    const q = guided ? all.filter(q => q.tema === state.topic)[state.positions[state.topic] || 0]
      : review ? all.find(q => q.id === state.errors[0]) : all[state.index];
    document.querySelector("#course-title").textContent = guided ? "Estudio por temas" : "Intensivo · Jornada " + (review ? 10 : Math.ceil(q.tema / 2));
    if (!guided) {
      const plan = element("details", "");
      element("summary", "Ver las 10 jornadas", plan);
      const days = element("ol", "", plan);
      for (let first = 1; first <= 17; first += 2) {
        element("li", TOPIC_NAMES[first] + " · " + TOPIC_NAMES[first + 1], days);
      }
      element("li", "Repaso de errores y simulacro final", days);
    }
    if (guided) {
      const label = element("label", "Tema del anexo ");
      const select = element("select", "", label);
      Object.entries(TOPIC_NAMES).forEach(([n, title]) => select.add(new Option(n + " · " + title, n)));
      select.value = state.topic;
      select.onchange = () => { state.topic = Number(select.value); redraw(); };
    }
    if (!q) {
      if (guided) {
        element("h3", "Tema completado");
        if (state.topic < 18) button("Pasar al siguiente tema", () => { state.topic++; redraw(); }, true);
        button("Volver a estudiar este tema", () => { state.positions[state.topic] = 0; redraw(); });
      } else {
        element("h3", state.finished ? "Intensivo completado" : "Simulacro final");
        element("p", "40 preguntas de los 18 temas. Verás la corrección al entregar el simulacro.");
        button(state.finished ? "Repetir simulacro" : "Comenzar simulacro", () => { dialog.close(); document.dispatchEvent(new Event("course-exam")); }, true);
      }
      return;
    }
    const topicDeck = all.filter(item => item.tema === q.tema);
    element("p", (review ? "Repaso de errores · " + state.errors.length + " pendientes" : "Tema " + q.tema + " · Lección " + (topicDeck.indexOf(q) + 1) + " de " + topicDeck.length)).className = "eyebrow";
    element("h3", TOPIC_NAMES[q.tema]);
    const answers = state.answers || (state.answers = {});
    const attempt = answers[q.id];
    if (!attempt && !review) {
      element("p", introductions[q.tema - 1]);
      element("p", q.explanation);
      element("h4", "Ejemplo del tema");
      element("p", examples[q.tema - 1]);
      button("Comprobar lo aprendido", () => { answers[q.id] = { choice: null }; redraw(); }, true);
      return;
    }
    element("h4", q.question);
    const resolved = attempt && attempt.choice !== null;
    q.options.forEach((option, i) => {
      const el = button(option, () => {
        const correct = i === q.answer;
        answers[q.id] = { choice: i };
        if (!guided && !correct && !state.errors.includes(q.id)) state.errors.push(q.id);
        document.dispatchEvent(new CustomEvent("course-answer", { detail: { id: q.id, correct } }));
        redraw();
      });
      el.disabled = Boolean(resolved);
      if (resolved && i === attempt.choice) el.textContent = "Tu respuesta · " + option;
    });
    if (resolved) {
      const correct = attempt.choice === q.answer;
      element("strong", correct ? "Correcto" : "Respuesta correcta · " + q.options[q.answer]);
      element("p", q.explanation);
      button("Continuar", () => {
        delete answers[q.id];
        if (guided) state.positions[state.topic] = (state.positions[state.topic] || 0) + 1;
        else if (review) { state.errors.shift(); if (!correct) state.errors.push(q.id); }
        else state.index++;
        redraw();
      }, true);
    }
  }
  document.querySelector("#guided").onclick = () => show("guided");
  document.querySelector("#intensive").onclick = () => show("intensive");
  document.querySelector("#course-close").onclick = () => dialog.close();
  document.addEventListener("course-exam-finished", () => { data.intensive.finished = true; save(); });
  document.querySelector("#open-settings").onclick = () => document.querySelector("#settings-dialog").showModal();
  function applyTheme() {
    document.querySelector("#pocket-layer")?.remove();
    document.body.classList.toggle("pocket", theme.value === "pocket");
    if (theme.value === "pocket") {
      const frame = document.createElement("iframe");
      frame.id = "pocket-layer";
      frame.title = "Fondo animado Pocketstudio";
      frame.tabIndex = -1;
      frame.setAttribute("aria-hidden", "true");
      frame.src = "pocket.html";
      document.body.prepend(frame);
    }
  }
  try { theme.value = localStorage.getItem("rtve.fondo") || "kit"; } catch { notice(); }
  theme.onchange = () => { applyTheme(); try { localStorage.setItem("rtve.fondo", theme.value); } catch { notice(); } };
  applyTheme();
})();
