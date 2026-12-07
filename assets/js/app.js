(() => {
  "use strict";
  const dias = [
    {fecha:"23 NOV 2026", dia:"Lunes 23 de noviembre", modalidad:"Virtual", eventos:[
      ["pln-espanol","09:00 – 10:00","Conferencia virtual","De las palabras a la Inteligencia Artificial: PLN en español","Dr. Víctor Giovanni Morales Trujillo","La conferencia aborda el Procesamiento del Lenguaje Natural (PLN) aplicado al español: cómo los sistemas computacionales analizan, interpretan y generan nuestro idioma. Permite comprender aplicaciones como asistentes conversacionales, clasificación de textos, búsqueda inteligente y herramientas que facilitan la interacción entre personas y máquinas.",["Procesamiento del Lenguaje Natural","Lengua española","Modelos de lenguaje"]],
      ["ia-inclusiva","10:00 – 11:00","Conferencia virtual","Innovación digital con Inteligencia Artificial responsable e inclusiva: sesgos algorítmicos, transparencia y representación equitativa","Dra. Yenny Villuendas-Rey","Se centra en el desarrollo y uso responsable de la inteligencia artificial. Explica por qué los datos pueden contener sesgos, cómo estos afectan las decisiones automatizadas y la importancia de crear sistemas transparentes, auditables y representativos de distintos grupos de personas.",["Ética en IA","Sesgos algorítmicos","Transparencia e inclusión"]],
      ["ia-llms-agentes","11:00 – 12:00","Conferencia virtual","No se acabó el futuro: cómo trabajar con IA, LLMs y agentes sin quedarte atrás","No especificado en el programa","Presenta el panorama de trabajo con inteligencia artificial, modelos extensos de lenguaje (LLM) y agentes capaces de ejecutar tareas. La idea central es aprender a integrar estas herramientas en actividades profesionales, mantener una actitud de aprendizaje continuo y desarrollar criterio para utilizarlas de forma productiva.",["LLM","Agentes de IA","Productividad"]],
      ["ingenieria-social","13:00 – 14:00","Conferencia virtual","Hackeando mentes: la ingeniería social y su impacto en México","MGTI. Ricardo Luis Ignacio Sánchez","Explora la ingeniería social como conjunto de técnicas de manipulación que buscan obtener información o provocar acciones de riesgo. El tema invita a reconocer engaños como phishing, suplantación de identidad y mensajes fraudulentos, además de fortalecer la cultura de prevención y protección de datos.",["Ciberseguridad","Phishing","Prevención"]],
      ["ask-me-anything","14:00 – 15:00","Conferencia virtual","Ask Me Anything: pregunta lo que quieras a un Ex-Googler y emprendedor en IA responsable","No especificado en el programa","Sesión abierta de preguntas y respuestas con una persona con experiencia en tecnología y emprendimiento relacionado con IA responsable. Su formato permite conversar sobre trayectoria profesional, innovación, retos de la industria, creación de productos y decisiones éticas al desarrollar soluciones con inteligencia artificial.",["Trayectoria tecnológica","Emprendimiento","IA responsable"]],
      ["ia-desarrollo-real","15:00 – 16:00","Conferencia virtual","IA en entornos de desarrollo reales","Ing. Irving Jahir Ramírez Flores","Aborda la incorporación de herramientas de inteligencia artificial en proyectos de software reales. Puede relacionarse con apoyo a la programación, generación y revisión de código, pruebas, documentación y automatización, destacando que la supervisión y validación del desarrollador siguen siendo necesarias.",["Desarrollo de software","Asistentes de código","Automatización"]],
      ["robotica-multimodal","16:00 – 17:00","Conferencia virtual","Multimodal Architecture for Mobile Robot Navigation Combining Natural Language Commands and Learning from Demonstration","Mtro. Alexander Agudelo Cárdenas","Presenta una arquitectura para que robots móviles interpreten instrucciones en lenguaje natural y aprendan observando demostraciones. Combina distintas fuentes de información para que el robot comprenda órdenes, relacione instrucciones con acciones y navegue en su entorno de manera más intuitiva.",["Robótica móvil","Lenguaje natural","Aprendizaje por demostración"]],
      ["analisis-datos","17:00 – 18:00","Conferencia virtual","Análisis de datos para la toma de decisiones estratégicas","Dra. Lesly Katherin Herrera Riveros","Explica el valor de convertir datos en información útil para decidir. El análisis permite identificar patrones, comparar indicadores, detectar oportunidades y respaldar estrategias con evidencia, en lugar de depender únicamente de intuiciones.",["Análisis de datos","Indicadores","Decisiones basadas en evidencia"]]
    ]},
    {fecha:"24 NOV 2026",dia:"Martes 24 de noviembre",modalidad:"Presencial · Cancha techada",eventos:[
      ["sonrisa","09:00 – 10:00","Conferencia magistral","Que nadie robe tu sonrisa","No especificado en el programa","El programa únicamente proporciona el título y no identifica al ponente ni una descripción temática. Por ello, este apartado conserva la referencia del evento sin atribuirle un contenido específico que no aparece en el documento.",["Conferencia magistral","Contenido por confirmar"]]
    ]},
    {fecha:"25 NOV 2026",dia:"Miércoles 25 de noviembre",modalidad:"Presencial · Centro Cultural Xicotepec",eventos:[
      ["marcha-humana","09:00 – 09:50","Conferencia presencial","Análisis de la marcha humana basado en inteligencia artificial y ambientes virtuales","Dr. Juan Carlos González Islas","Trata sobre el uso de inteligencia artificial y entornos virtuales para analizar el movimiento al caminar. Estas tecnologías pueden ayudar a estudiar patrones de marcha, reconocer alteraciones y apoyar evaluaciones biomecánicas o procesos de rehabilitación.",["Visión por computadora","Biomecánica","Entornos virtuales"]],
      ["estado-ia","09:50 – 10:40","Conferencia presencial","Estado actual de la Inteligencia Artificial","Dr. Félix Agustín Castro Espinoza","Ofrece una visión general del desarrollo actual de la IA, sus capacidades, aplicaciones y desafíos. El tema permite ubicar avances recientes, reconocer sus límites y reflexionar sobre su impacto en sectores productivos, educativos y sociales.",["Panorama de IA","Aplicaciones","Retos tecnológicos"]],
      ["seguridad-ia","10:40 – 11:30","Conferencia presencial","Conectar, proteger y evolucionar: seguridad informática en la era de la inteligencia artificial","Ing. Sergio Cruz Molina","Relaciona la transformación digital y la inteligencia artificial con los retos de la seguridad informática. Aborda la necesidad de proteger redes, sistemas e información, anticipar amenazas y adaptar las prácticas de ciberseguridad a tecnologías cada vez más conectadas.",["Ciberseguridad","Protección de datos","Amenazas digitales"]],
      ["ml-salud","12:00 – 12:50","Conferencia presencial","Machine Learning: aplicaciones en la salud","Dra. Abril Valeria Uriarte Arcia","Explora cómo el aprendizaje automático puede apoyar al sector salud mediante el análisis de datos clínicos, la identificación de patrones y herramientas de apoyo al diagnóstico. También invita a considerar la calidad de los datos, la privacidad y la supervisión profesional.",["Machine Learning","Salud digital","Apoyo al diagnóstico"]],
      ["diagnostico-aumentado","12:50 – 13:40","Conferencia presencial","La transición hacia el diagnóstico Médico Aumentado por IA","Dr. Antonio Alarcón Paredes","Aborda la evolución hacia un diagnóstico médico apoyado por inteligencia artificial. Estas herramientas pueden analizar información e imágenes médicas y ofrecer elementos adicionales para la valoración clínica, sin sustituir el criterio, la responsabilidad ni la decisión del personal médico.",["IA médica","Diagnóstico asistido","Decisión clínica"]],
      ["apnea-sueno","13:40 – 14:30","Conferencia presencial","Descifrando el sueño: el impacto de la Inteligencia Artificial en la Apnea Obstructiva","Dr. Elías Jesús Ventura Molina","Se enfoca en la apnea obstructiva del sueño y en cómo la inteligencia artificial puede contribuir al análisis de señales y patrones relacionados con el descanso. El uso de estas técnicas puede apoyar la detección y evaluación, siempre dentro de un proceso médico especializado.",["Apnea obstructiva","Análisis de señales","IA en salud"]]
    ]},
    {fecha:"26 NOV 2026",dia:"Jueves 26 de noviembre",modalidad:"Presencial · Cancha techada",eventos:[
      ["ventaja-cero","09:00","Conferencia magistral","Construyendo tu ventaja desde cero","No especificado en el programa","El programa registra esta conferencia magistral, pero no incluye ponente ni descripción. El resumen se mantiene deliberadamente abierto para no atribuirle ideas o contenidos que no están documentados.",["Conferencia magistral","Contenido por confirmar"]]
    ]},
    {fecha:"27 NOV 2026",dia:"Viernes 27 de noviembre",modalidad:"Presencial · Cancha techada",eventos:[
      ["todo-sale-bien","09:00 – 10:30","Conferencia magistral","Sí todo está saliendo bien, algo estás haciendo mal","No especificado en el programa","El título plantea una reflexión sobre la mejora continua y la disposición a cuestionar la comodidad. Sin una descripción oficial o el nombre del ponente, esta síntesis se limita a señalar el enfoque sugerido por el título, sin presentarlo como contenido confirmado.",["Mejora continua","Innovación","Reflexión"]],
      ["conferencia-1030","10:30 – 11:00","Conferencia magistral","Conferencia magistral (título no indicado)","No especificado en el programa","El horario aparece en el programa como conferencia magistral, pero el documento no muestra un título ni ponente para este espacio. Se deja identificado para que puedas completar la información si cuentas con ella.",["Título pendiente","Ponente pendiente"]],
      ["ia-tu-sabes","11:00 – 11:30","Conferencia magistral","¿IA-tu sabes?","L.S.C.A. Raúl Eduardo González Argote","El título propone acercarse a la inteligencia artificial desde una pregunta directa. La ponencia puede servir como punto de partida para explorar qué es la IA, qué puede hacer, cuáles son sus límites y cómo distinguir entre expectativas, posibilidades y usos reales.",["Alfabetización en IA","Capacidades y límites","Uso crítico"]],
      ["copilotos-aula","11:30 – 12:00","Conferencia magistral","Copilotos en el Aula: Código, Algoritmos y el Futuro de la Educación con IA","No especificado en el programa","Examina el papel de los copilotos de inteligencia artificial en la educación, especialmente como apoyo para aprender programación, comprender algoritmos y resolver problemas. También abre la reflexión sobre el acompañamiento docente, la integridad académica y el uso responsable de estas herramientas.",["IA educativa","Programación","Aprendizaje asistido"]],
      ["de-que-escuela","12:45 – 13:30","Conferencia magistral","¿De qué escuela vienes?","I.T.I.C. Rodolfo J. Cuevas Cabrera","El programa no incluye una descripción temática. El título permite identificar una ponencia de carácter reflexivo, pero no es suficiente para afirmar su contenido. Se conserva la información oficial y se deja el resumen sujeto a complementarse con apuntes o materiales de la sesión.",["Trayectoria","Identidad académica","Contenido por confirmar"]],
      ["codigo-al-dato","13:30 – 14:15","Conferencia magistral","Del Código al Dato: Construyendo la Tecnología del Futuro","Ing. Uriel Arturo Leal Romero","Conecta el desarrollo de software con el aprovechamiento de los datos. El tema permite reflexionar sobre cómo el código crea sistemas que generan, procesan y transforman datos en soluciones tecnológicas, y sobre la importancia de diseñar herramientas útiles para las necesidades futuras.",["Desarrollo de software","Datos","Innovación tecnológica"]],
      ["mas-alla-producto","14:15 – 15:00","Conferencia magistral","Más Allá del Producto: Personas, Procesos e Innovación","I.T.I.C. Edith Calva Pacheco","Propone mirar la innovación más allá del objeto o software terminado. Destaca la relación entre las personas que utilizan o desarrollan una solución, los procesos que la hacen posible y la mejora continua que permite generar valor sostenible.",["Experiencia humana","Procesos","Innovación"]],
      ["ecosistemas-digitales","15:00 – 15:45","Conferencia magistral","Ecosistemas Digitales","M.B.A. Perla Salcedo Sánchez","Aborda los entornos donde plataformas, organizaciones, usuarios, datos y servicios digitales se relacionan. Comprender un ecosistema digital ayuda a identificar cómo colaboran sus componentes, cómo se crea valor y qué oportunidades surgen de la transformación digital.",["Transformación digital","Plataformas","Colaboración"]]
    ]}
  ];

  const esc = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const timeline = document.getElementById("linea-tiempo");
  const dialog = document.getElementById("detalle-conferencia");
  const detail = document.getElementById("detalle-contenido");
  const close = dialog.querySelector(".dialog-close");
  const total = dias.reduce((sum, day) => sum + day.eventos.length, 0);
  document.getElementById("total-conferencias").textContent = String(total).padStart(2,"0");

  timeline.innerHTML = dias.map(day => `
    <section class="day-block">
      <div class="day-heading">
        <div class="day-date"><span>${esc(day.fecha)}</span><h3>${esc(day.dia)}</h3></div>
        <span class="day-mode">${esc(day.modalidad)}</span>
      </div>
      <div class="timeline-list">
        ${day.eventos.map(event => `
          <a class="timeline-event" href="#${esc(event[0])}" data-event-id="${esc(event[0])}">
            <span class="event-dot"></span>
            <span class="event-time">${esc(event[1])}</span>
            <span class="event-info"><small>${esc(event[2])}</small><strong>${esc(event[3])}</strong><span class="event-speaker">${esc(event[4])}</span></span>
            <span class="event-arrow" aria-hidden="true">↗</span>
          </a>`).join("")}
      </div>
    </section>`).join("");

  const allEvents = new Map(dias.flatMap(day => day.eventos.map(event => [event[0],{event,day}])));
  function openEvent(id) {
    const item = allEvents.get(id);
    if (!item) return;
    const [eventId,time,type,title,speaker,summary,keywords] = item.event;
    detail.innerHTML = `
      <p class="eyebrow dark">${esc(item.day.fecha)} · ${esc(type)}</p>
      <h2 id="detalle-titulo">${esc(title)}</h2>
      <p class="dialog-meta"><strong>Horario:</strong> ${esc(time)} &nbsp;·&nbsp; <strong>Ponente:</strong> ${esc(speaker)}</p>
      <p class="dialog-summary">${esc(summary)}</p>
      <div class="keywords">${keywords.map(word => `<span>${esc(word)}</span>`).join("")}</div>
      <p class="dialog-footnote">Síntesis temática elaborada a partir del título y los datos del programa.</p>`;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else { dialog.setAttribute("open",""); }
  }
  timeline.addEventListener("click", event => {
    const link = event.target.closest("[data-event-id]");
    if (!link) return;
    event.preventDefault();
    openEvent(link.dataset.eventId);
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && dialog.open) dialog.close();
  });
})();