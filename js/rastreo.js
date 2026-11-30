// Estos estados y guías son datos de demostración; en producción se consultarían desde una API.
const envios = {
  "NBC-2026-001": {
    destino: "Heredia, Costa Rica",
    estado: 4,
    eventos: ["Guía creada", "En tránsito", "Centro de distribución", "En reparto", "Entregado"],
    fechas: ["24 nov, 8:15 a. m.", "24 nov, 11:40 a. m.", "25 nov, 6:20 a. m.", "25 nov, 9:05 a. m.", "25 nov, 11:32 a. m."]
  },
  "NBC-2026-002": {
    destino: "Cartago, Costa Rica",
    estado: 2,
    eventos: ["Guía creada", "En tránsito", "Centro de distribución", "En reparto", "Entregado"],
    fechas: ["27 nov, 7:50 a. m.", "27 nov, 12:10 p. m.", "28 nov, 6:45 a. m.", "", ""]
  },
  "NBC-2026-003": {
    destino: "Liberia, Guanacaste",
    estado: 1,
    eventos: ["Guía creada", "En tránsito", "Centro de distribución", "En reparto", "Entregado"],
    fechas: ["29 nov, 9:20 a. m.", "30 nov, 8:10 a. m.", "", "", ""]
  }
};

const formulario = document.querySelector("#tracking-form");
const campoGuia = document.querySelector("#tracking-number");
const resultado = document.querySelector("#tracking-result");

function mostrarResultado(guia) {
  const envio = envios[guia];

  if (!envio) {
    resultado.innerHTML = `
      <div class="tracking-error" role="alert">
        <span class="error-icon" aria-hidden="true">!</span>
        <p class="eyebrow">No encontramos esa guía</p>
        <h2>Revisá el número e intentá de nuevo.</h2>
        <p>Esta demostración reconoce las guías NBC-2026-001, NBC-2026-002 y NBC-2026-003.</p>
      </div>`;
    return;
  }

  const pasos = envio.eventos.map((evento, indice) => {
    const completado = indice < envio.estado;
    const actual = indice === envio.estado;
    const clase = completado ? "is-complete" : actual ? "is-current" : "";
    const fecha = envio.fechas[indice] || "Pendiente";
    return `<li class="timeline-step ${clase}">
      <span class="timeline-marker" aria-hidden="true">${completado ? "✓" : indice + 1}</span>
      <div class="timeline-copy"><h3>${evento}</h3><p>${fecha}</p></div>
      ${actual ? '<span class="current-label">Estado actual</span>' : ""}
    </li>`;
  }).join("");

  const estadoActual = envio.eventos[envio.estado];
  resultado.innerHTML = `
    <div class="tracking-summary">
      <div><p class="eyebrow">Resultado de consulta</p><h2>${guia}</h2></div>
      <span class="tracking-status">${estadoActual}</span>
    </div>
    <p class="tracking-destination"><span aria-hidden="true">⌖</span> Destino: <strong>${envio.destino}</strong></p>
    <ol class="tracking-timeline" aria-label="Progreso del envío">${pasos}</ol>
    <p class="result-demo-caption">Información ficticia para fines demostrativos.</p>`;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  mostrarResultado(campoGuia.value.trim().toUpperCase());
});

document.querySelectorAll("[data-guide]").forEach((boton) => {
  boton.addEventListener("click", () => {
    campoGuia.value = boton.dataset.guide;
    mostrarResultado(boton.dataset.guide);
  });
});
