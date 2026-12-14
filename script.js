/* ==========================================================================
   SALUD AL DÍA — LÓGICA INTERACTIVA, SIMULACIONES IA Y ACCESIBILIDAD
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. DATOS DEL DOMINIO (CORRESPONDENCIA CON EL MUNDO REAL)
// --------------------------------------------------------------------------
const CENTROS_MEDICOS = [
  {
    id: "c1",
    nombre: "Clínica Express Miraflores",
    especialidad: "Medicina General",
    ubicacion: "Miraflores",
    horario: "Mañana",
    horaDetalle: "08:00 AM - 11:30 AM",
    costo: 75,
    esperaMin: 10,
    doctor: "Dra. Carla Valdivia"
  },
  {
    id: "c2",
    nombre: "Centro Médico San Isidro Salud",
    especialidad: "Cardiología",
    ubicacion: "San Isidro",
    horario: "Noche",
    horaDetalle: "06:30 PM - 08:30 PM",
    costo: 160,
    esperaMin: 15,
    doctor: "Dr. Javier Mendoza"
  },
  {
    id: "c3",
    nombre: "Policlínico Surco Rápido",
    especialidad: "Dermatología",
    ubicacion: "Surco",
    horario: "Tarde",
    horaDetalle: "02:00 PM - 05:30 PM",
    costo: 110,
    esperaMin: 20,
    doctor: "Dra. Lucía Paredes"
  },
  {
    id: "c4",
    nombre: "Dental & Salud San Borja",
    especialidad: "Odontología",
    ubicacion: "San Borja",
    horario: "Noche",
    horaDetalle: "06:00 PM - 09:00 PM",
    costo: 90,
    esperaMin: 5,
    doctor: "Dr. Renato Ríos"
  },
  {
    id: "c5",
    nombre: "Instituto Oftalmológico Miraflores",
    especialidad: "Oftalmología",
    ubicacion: "Miraflores",
    horario: "Mañana",
    horaDetalle: "07:30 AM - 11:00 AM",
    costo: 130,
    esperaMin: 25,
    doctor: "Dra. Sofía Chávez"
  },
  {
    id: "c6",
    nombre: "Consultorio Ejecutivo San Isidro",
    especialidad: "Medicina General",
    ubicacion: "San Isidro",
    horario: "Noche",
    horaDetalle: "07:00 PM - 09:00 PM",
    costo: 95,
    esperaMin: 8,
    doctor: "Dr. Andrés Salazar"
  }
];

const CAMPANAS_VACUNACION = [
  {
    id: "v1",
    titulo: "Jornada Pentavalente y Rotavirus",
    edadGrupo: "0-1",
    edadTexto: "0 a 1 año (Lactantes)",
    ubicacion: "Jesús María",
    sede: "Centro Materno Infantil Jesús María",
    fecha: "Este fin de semana",
    fechaExacta: "Sábado y Domingo (08:00 AM - 02:00 PM)",
    cupos: 14,
    requisitos: ["DNI del menor y del apoderado", "Cartilla de vacunación física", "No presentar fiebre en las últimas 48h"]
  },
  {
    id: "v2",
    titulo: "Refuerzo SPR (Sarampión, Paperas y Rubéola)",
    edadGrupo: "2-5",
    edadTexto: "2 a 5 años (Preescolar)",
    ubicacion: "Surco",
    sede: "Parque de la Amistad - Módulo Salud",
    fecha: "Este fin de semana",
    fechaExacta: "Sábado (09:00 AM - 03:00 PM)",
    cupos: 8,
    requisitos: ["DNI del niño/a", "Carné de control CRED", "Acudir con ropa holgada"]
  },
  {
    id: "v3",
    titulo: "Vacunación Escolar Influenza y Tétanos",
    edadGrupo: "6-11",
    edadTexto: "6 a 11 años (Escolar)",
    ubicacion: "San Miguel",
    sede: "Policlínico Municipal San Miguel",
    fecha: "Próxima semana",
    fechaExacta: "Miércoles y Viernes (08:30 AM - 04:00 PM)",
    cupos: 22,
    requisitos: ["DNI del menor", "Autorización firmada por padre/madre", "Desayuno ligero previo"]
  },
  {
    id: "v4",
    titulo: "Campaña Preventiva VPH Adolescente",
    edadGrupo: "12-17",
    edadTexto: "12 a 17 años (Adolescentes)",
    ubicacion: "Los Olivos",
    sede: "Hospital Municipal Los Olivos",
    fecha: "Todo el mes",
    fechaExacta: "Lunes a Sábado (08:00 AM - 05:00 PM)",
    cupos: 0,
    requisitos: ["DNI del adolescente", "Presencia de un padre o tutor legal"]
  }
];

const CHEQUEOS_MAYORES = [
  {
    titulo: "Control Cardiovascular y Presión Arterial",
    frecuencia: "Cada 3 meses",
    detalle: "Electrocardiograma y medición de presión para prevenir riesgos cardíacos."
  },
  {
    titulo: "Perfil Lipídico y Glucosa en Ayunas",
    frecuencia: "Cada 6 meses",
    detalle: "Análisis de sangre sencillo para vigilar colesterol, triglicéridos y azúcar."
  },
  {
    titulo: "Densitometría Ósea y Evaluación Visual",
    frecuencia: "Una vez al año",
    detalle: "Prevención de osteoporosis, cataratas y mejora del equilibrio al caminar."
  }
];

const GLOSARIO_MEDICO = [
  {
    termino: "Hipertensión Arterial",
    definicion: "Es cuando la fuerza de la sangre contra las paredes de las arterias es demasiado alta de forma constante. Se controla con poca sal, caminatas suaves y medicación."
  },
  {
    termino: "Glucosa en Ayunas",
    definicion: "Es la medición del nivel de azúcar en la sangre después de no haber comido durante 8 horas. Ayuda a detectar o controlar la diabetes."
  },
  {
    termino: "Colesterol LDL",
    definicion: "Conocido como 'colesterol malo'. Si está elevado, puede acumularse en las arterias. Se reduce comiendo más verduras, pescado y avena."
  },
  {
    termino: "Electrocardiograma (EKG)",
    definicion: "Es un examen rápido y sin dolor que registra las señales eléctricas del corazón para verificar que lata a buen ritmo."
  }
];

// --------------------------------------------------------------------------
// 2. ESTADO DE LA APLICACIÓN
// --------------------------------------------------------------------------
const state = {
  comparador: [],
  citasAdultos: [],
  reservasPadres: [],
  citasMayores: [],
  wizardStep: 1
};

// --------------------------------------------------------------------------
// 3. UTILIDADES (VISIBILIDAD DEL ESTADO Y SÍNTESIS DE VOZ)
// --------------------------------------------------------------------------
function showToast(mensaje) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = mensaje;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3800);
}

function speakText(texto) {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(texto);
    utterance.lang = "es-ES";
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  }
}

// --------------------------------------------------------------------------
// 4. NAVEGACIÓN ENFOCADA ENTRE LOS 3 SEGMENTOS
// --------------------------------------------------------------------------
const navTabs = document.querySelectorAll(".nav-tab");
const viewSections = document.querySelectorAll(".view-section");

function switchView(viewName) {
  navTabs.forEach((tab) => {
    const isTarget = tab.dataset.view === viewName;
    tab.classList.toggle("active", isTarget);
    tab.setAttribute("aria-pressed", String(isTarget));
  });

  viewSections.forEach((sec) => {
    const isTarget = sec.id === `view-${viewName}`;
    sec.hidden = !isTarget;
    sec.classList.toggle("active", isTarget);
  });
}

navTabs.forEach((tab) => {
  tab.addEventListener("click", () => switchView(tab.dataset.view));
});

// ==========================================================================
// MÓDULO 1: ADULTOS CON POCO TIEMPO
// ==========================================================================
const adSpecEl = document.getElementById("ad-especialidad");
const adUbiEl = document.getElementById("ad-ubicacion");
const adHorEl = document.getElementById("ad-horario");
const adPresEl = document.getElementById("ad-presupuesto");
const adPresValEl = document.getElementById("ad-presupuesto-val");

function renderCentrosAdultos() {
  const spec = adSpecEl.value;
  const ubi = adUbiEl.value;
  const hor = adHorEl.value;
  const maxCost = Number(adPresEl.value);
  adPresValEl.textContent = `S/ ${maxCost}`;

  const filtrados = CENTROS_MEDICOS.filter((c) => {
    return (
      (spec === "todos" || c.especialidad === spec) &&
      (ubi === "todos" || c.ubicacion === ubi) &&
      (hor === "todos" || c.horario === hor) &&
      c.costo <= maxCost
    );
  });

  document.getElementById("ad-count").textContent = filtrados.length;
  const grid = document.getElementById("ad-centers-grid");

  if (filtrados.length === 0) {
    grid.innerHTML = `<p class="empty-msg">No hay centros que coincidan con estos filtros. Intenta ampliar tu horario o presupuesto.</p>`;
    return;
  }

  grid.innerHTML = filtrados
    .map(
      (c) => `
      <article class="card">
        <div>
          <div class="card-top">
            <span class="card-badge">${c.especialidad}</span>
            <span class="card-price">S/ ${c.costo}</span>
          </div>
          <h4>${c.nombre}</h4>
          <ul class="card-meta">
            <li>📍 <strong>Ubicación:</strong> ${c.ubicacion}</li>
            <li>🕒 <strong>Turno:</strong> ${c.horario} (${c.horaDetalle})</li>
            <li>⏳ <strong>Espera estimada:</strong> ${c.esperaMin} minutos</li>
            <li>👨‍⚕️ <strong>Especialista:</strong> ${c.doctor}</li>
          </ul>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-primary btn-sm" onclick="reservarCitaAdulto('${c.id}')">
            Reservar cita
          </button>
          <button type="button" class="btn btn-outline btn-sm" onclick="toggleComparar('${c.id}')">
            ⚖️ Comparar
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function toggleComparar(id) {
  const index = state.comparador.indexOf(id);
  if (index > -1) {
    state.comparador.splice(index, 1);
    showToast("Centro retirado del comparador.");
  } else {
    if (state.comparador.length >= 3) {
      showToast("⚠️ Solo puedes comparar hasta 3 centros a la vez.");
      return;
    }
    state.comparador.push(id);
    showToast("Centro añadido al comparador.");
  }
  renderComparadorAdultos();
}

function renderComparadorAdultos() {
  document.getElementById("ad-comp-count").textContent = state.comparador.length;
  const container = document.getElementById("ad-compare-container");

  if (state.comparador.length === 0) {
    container.innerHTML = `<p class="empty-msg">Haz clic en "Comparar" en hasta 3 centros para evaluar tarifa, tiempo de espera y horarios.</p>`;
    return;
  }

  const seleccionados = state.comparador.map((id) => CENTROS_MEDICOS.find((c) => c.id === id));

  container.innerHTML = `
    <table class="comp-table">
      <thead>
        <tr>
          <th>Criterio</th>
          ${seleccionados.map((c) => `<th>${c.nombre}</th>`).join("")}
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Especialidad</strong></td>
          ${seleccionados.map((c) => `<td>${c.especialidad}</td>`).join("")}
        </tr>
        <tr>
          <td><strong>Costo Consulta</strong></td>
          ${seleccionados.map((c) => `<td><strong>S/ ${c.costo}</strong></td>`).join("")}
        </tr>
        <tr>
          <td><strong>Tiempo de Espera</strong></td>
          ${seleccionados.map((c) => `<td>${c.esperaMin} min</td>`).join("")}
        </tr>
        <tr>
          <td><strong>Horario</strong></td>
          ${seleccionados.map((c) => `<td>${c.horaDetalle}</td>`).join("")}
        </tr>
      </tbody>
    </table>
  `;
}

function reservarCitaAdulto(id) {
  const centro = CENTROS_MEDICOS.find((c) => c.id === id);
  if (!centro) return;

  const nuevaCita = {
    citaId: Date.now(),
    centro: centro.nombre,
    especialidad: centro.especialidad,
    horario: centro.horaDetalle,
    costo: centro.costo,
    estado: "Confirmada • En espera de turno"
  };

  state.citasAdultos.push(nuevaCita);
  renderCitasAdultos();
  showToast(`✅ Cita agendada en ${centro.nombre}`);
}

function avanzarEstadoCita(citaId) {
  const cita = state.citasAdultos.find((c) => c.citaId === citaId);
  if (!cita) return;
  cita.estado = cita.estado.includes("Confirmada")
    ? "Check-in realizado • Pasando a consultorio"
    : "Consulta completada";
  renderCitasAdultos();
  showToast("Estado de seguimiento actualizado.");
}

function cancelarCitaAdulto(citaId) {
  state.citasAdultos = state.citasAdultos.filter((c) => c.citaId !== citaId);
  renderCitasAdultos();
  showToast("Cita cancelada correctamente.");
}

function renderCitasAdultos() {
  document.getElementById("ad-citas-count").textContent = state.citasAdultos.length;
  const list = document.getElementById("ad-citas-list");

  if (state.citasAdultos.length === 0) {
    list.innerHTML = `<li class="empty-msg">No tienes citas agendadas todavía.</li>`;
    return;
  }

  list.innerHTML = state.citasAdultos
    .map(
      (c) => `
      <li class="list-item-card">
        <div>
          <strong>${c.centro}</strong> — ${c.especialidad}<br/>
          <small>🕒 ${c.horario} | Tarifa: S/ ${c.costo}</small><br/>
          <span class="status-badge">${c.estado}</span>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-sm btn-outline" onclick="avanzarEstadoCita(${c.citaId})">Actualizar estado</button>
          <button type="button" class="btn btn-sm btn-danger" onclick="cancelarCitaAdulto(${c.citaId})">Cancelar</button>
        </div>
      </li>
    `
    )
    .join("");
}

// Simulación IA: Adultos con Poco Tiempo (Aceptar, Modificar, Rechazar, Cancelar)
document.getElementById("btn-ai-adultos").addEventListener("click", () => {
  generarSugerenciaIAAdultos();
});

function generarSugerenciaIAAdultos(customBudget = null, customPriority = null) {
  const spec = document.getElementById("ai-ad-spec").value;
  const budget = customBudget !== null ? Number(customBudget) : Number(document.getElementById("ai-ad-budget").value);
  const priority = customPriority || document.getElementById("ai-ad-urgency").value;
  const output = document.getElementById("ai-ad-output");

  let candidatos = CENTROS_MEDICOS.filter((c) => c.especialidad === spec && c.costo <= budget);
  if (candidatos.length === 0) {
    candidatos = CENTROS_MEDICOS.filter((c) => c.costo <= budget);
  }

  if (candidatos.length === 0) {
    output.innerHTML = `
      <div class="ai-result-card">
        <h4>⚠️ Sin coincidencias exactas dentro de S/ ${budget}</h4>
        <p>El presupuesto ingresado es menor a las tarifas disponibles. Puedes modificar tu presupuesto para recalcular.</p>
        <div class="ai-actions">
          <button type="button" class="btn btn-sm btn-outline" onclick="mostrarModificarIAAdultos(${budget})">✏️ Modificar presupuesto</button>
          <button type="button" class="btn btn-sm btn-danger" onclick="cerrarIAAdultos()">Cancelar</button>
        </div>
        <div id="ai-ad-modify-slot"></div>
      </div>
    `;
    return;
  }

  candidatos.sort((a, b) => (priority === "rapidez" ? a.esperaMin - b.esperaMin : a.costo - b.costo));
  const elegido = candidatos[0];

  output.innerHTML = `
    <div class="ai-result-card">
      <h4>✨ Recomendación IA: ${elegido.nombre} (${elegido.especialidad})</h4>
      <p><strong>Por qué te conviene:</strong> Priorizando <em>${priority === "rapidez" ? "menor tiempo de espera" : "ahorro"}</em> dentro de tu presupuesto de <strong>S/ ${budget}</strong>, este centro atiende en turno <strong>${elegido.horario}</strong> (${elegido.horaDetalle}) con solo <strong>${elegido.esperaMin} min de espera</strong> y tarifa de <strong>S/ ${elegido.costo}</strong>.</p>
      <div class="ai-actions">
        <button type="button" class="btn btn-sm btn-accent" onclick="aceptarIAAdultos('${elegido.id}')">✅ Aceptar y agendar</button>
        <button type="button" class="btn btn-sm btn-outline" onclick="mostrarModificarIAAdultos(${budget})">✏️ Modificar criterios</button>
        <button type="button" class="btn btn-sm btn-danger" onclick="rechazarIAAdultos()">❌ Rechazar</button>
        <button type="button" class="btn btn-sm btn-outline" onclick="cerrarIAAdultos()">Cancelar</button>
      </div>
      <div id="ai-ad-modify-slot"></div>
    </div>
  `;
}

function aceptarIAAdultos(id) {
  reservarCitaAdulto(id);
  cerrarIAAdultos();
}

function mostrarModificarIAAdultos(currentBudget) {
  const slot = document.getElementById("ai-ad-modify-slot");
  slot.innerHTML = `
    <div class="ai-modify-box">
      <label for="mod-ad-budget">Nuevo presupuesto (S/):</label>
      <input type="number" id="mod-ad-budget" value="${currentBudget + 40}" min="40" max="500" />
      <select id="mod-ad-prio">
        <option value="rapidez">Menor espera</option>
        <option value="ahorro">Menor costo</option>
      </select>
      <button type="button" class="btn btn-sm btn-primary" onclick="aplicarModificarIAAdultos()">Recalcular</button>
    </div>
  `;
}

function aplicarModificarIAAdultos() {
  const newB = document.getElementById("mod-ad-budget").value;
  const newP = document.getElementById("mod-ad-prio").value;
  document.getElementById("ai-ad-budget").value = newB;
  document.getElementById("ai-ad-urgency").value = newP;
  generarSugerenciaIAAdultos(newB, newP);
}

function rechazarIAAdultos() {
  showToast("Sugerencia rechazada. Puedes explorar manualmente los centros disponibles.");
  cerrarIAAdultos();
}

function cerrarIAAdultos() {
  document.getElementById("ai-ad-output").innerHTML = "";
}

[adSpecEl, adUbiEl, adHorEl, adPresEl].forEach((el) => el.addEventListener("input", renderCentrosAdultos));
document.getElementById("btn-reset-adultos").addEventListener("click", () => {
  document.getElementById("form-filtros-adultos").reset();
  renderCentrosAdultos();
  showToast("Filtros restablecidos.");
});
document.getElementById("btn-clear-ad-comp").addEventListener("click", () => {
  state.comparador = [];
  renderComparadorAdultos();
});

// ==========================================================================
// MÓDULO 2: PADRES DE FAMILIA
// ==========================================================================
const padEdadEl = document.getElementById("pad-edad");
const padUbiEl = document.getElementById("pad-ubicacion");
const padFechaEl = document.getElementById("pad-fecha");
const padCuposEl = document.getElementById("pad-solo-cupos");

function renderCampanasPadres() {
  const edad = padEdadEl.value;
  const ubi = padUbiEl.value;
  const fecha = padFechaEl.value;
  const soloCupos = padCuposEl.value;

  const filtradas = CAMPANAS_VACUNACION.filter((v) => {
    return (
      (edad === "todos" || v.edadGrupo === edad) &&
      (ubi === "todos" || v.ubicacion === ubi) &&
      (fecha === "todos" || v.fecha === fecha) &&
      (soloCupos === "todos" || v.cupos > 0)
    );
  });

  document.getElementById("pad-count").textContent = filtradas.length;
  const grid = document.getElementById("pad-campaigns-grid");

  if (filtradas.length === 0) {
    grid.innerHTML = `<p class="empty-msg">No se encontraron campañas con esos filtros.</p>`;
    return;
  }

  grid.innerHTML = filtradas
    .map(
      (v) => `
      <article class="card">
        <div>
          <div class="card-top">
            <span class="card-badge">${v.edadTexto}</span>
            <span class="quota-pill ${v.cupos > 0 ? "quota-ok" : "quota-full"}">
              ${v.cupos > 0 ? `${v.cupos} cupos libres` : "Cupos agotados"}
            </span>
          </div>
          <h4>${v.titulo}</h4>
          <ul class="card-meta">
            <li>🏥 <strong>Sede:</strong> ${v.sede} (${v.ubicacion})</li>
            <li>📅 <strong>Fecha:</strong> ${v.fechaExacta}</li>
          </ul>
          <details class="req-details">
            <summary>📋 Verificar requisitos antes de asistir</summary>
            <ul>
              ${v.requisitos.map((r) => `<li>${r}</li>`).join("")}
            </ul>
          </details>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-primary btn-sm" ${v.cupos === 0 ? "disabled" : ""} onclick="reservarCupoVacuna('${v.id}')">
            ${v.cupos > 0 ? "🎟️ Reservar cupo" : "Sin cupos"}
          </button>
          <button type="button" class="btn btn-outline btn-sm" onclick="compartirCampana('${v.id}')">
            📤 Compartir
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function reservarCupoVacuna(id) {
  const camp = CAMPANAS_VACUNACION.find((v) => v.id === id);
  if (!camp || camp.cupos <= 0) return;

  camp.cupos -= 1;
  state.reservasPadres.push({
    resId: Date.now(),
    titulo: camp.titulo,
    sede: camp.sede,
    fecha: camp.fechaExacta
  });

  renderCampanasPadres();
  renderReservasPadres();
  showToast(`✅ Cupo reservado para: ${camp.titulo}`);
}

function compartirCampana(id) {
  const camp = CAMPANAS_VACUNACION.find((v) => v.id === id);
  if (!camp) return;
  const textoCompartir = `Campaña de vacunación: ${camp.titulo} (${camp.edadTexto}) en ${camp.sede} - ${camp.fechaExacta}. Vía Salud al Día.`;

  if (navigator.clipboard) {
    navigator.clipboard.writeText(textoCompartir);
  }
  showToast("📋 Enlace e información de campaña copiados para compartir.");
}

function renderReservasPadres() {
  document.getElementById("pad-res-count").textContent = state.reservasPadres.length;
  const list = document.getElementById("pad-reservas-list");

  if (state.reservasPadres.length === 0) {
    list.innerHTML = `<li class="empty-msg">Aún no has reservado cupos en campañas de vacunación.</li>`;
    return;
  }

  list.innerHTML = state.reservasPadres
    .map(
      (r) => `
      <li class="list-item-card">
        <div>
          <strong>${r.titulo}</strong><br/>
          <small>🏥 ${r.sede} | 📅 ${r.fecha}</small>
        </div>
        <span class="status-badge">Cupo Confirmado</span>
      </li>
    `
    )
    .join("");
}

// Simulación IA: Padres de Familia (Recomendación por edad)
document.getElementById("btn-ai-padres").addEventListener("click", () => {
  generarSugerenciaIAPadres();
});

function generarSugerenciaIAPadres(customAge = null) {
  const ageGroup = customAge || document.getElementById("ai-pad-age").value;
  const childName = document.getElementById("ai-pad-name").value.trim() || "tu hijo/a";
  const output = document.getElementById("ai-pad-output");

  const camp = CAMPANAS_VACUNACION.find((v) => v.edadGrupo === ageGroup);
  if (!camp) return;

  output.innerHTML = `
    <div class="ai-result-card">
      <h4>✨ Esquema sugerido para ${childName} (${camp.edadTexto})</h4>
      <p><strong>Campaña recomendada:</strong> ${camp.titulo} en <strong>${camp.sede}</strong> (${camp.fechaExacta}). Actualmente cuenta con <strong>${camp.cupos} cupos disponibles</strong>.</p>
      <div class="ai-actions">
        <button type="button" class="btn btn-sm btn-accent" ${camp.cupos === 0 ? "disabled" : ""} onclick="aceptarIAPadres('${camp.id}')">✅ Aceptar y reservar cupo</button>
        <button type="button" class="btn btn-sm btn-outline" onclick="mostrarModificarIAPadres()">✏️ Cambiar edad</button>
        <button type="button" class="btn btn-sm btn-danger" onclick="rechazarIAPadres()">❌ Rechazar</button>
        <button type="button" class="btn btn-sm btn-outline" onclick="cerrarIAPadres()">Cancelar</button>
      </div>
      <div id="ai-pad-modify-slot"></div>
    </div>
  `;
}

function aceptarIAPadres(id) {
  reservarCupoVacuna(id);
  cerrarIAPadres();
}

function mostrarModificarIAPadres() {
  document.getElementById("ai-pad-modify-slot").innerHTML = `
    <div class="ai-modify-box">
      <label for="mod-pad-age">Selecciona otro rango de edad:</label>
      <select id="mod-pad-age">
        <option value="0-1">0 a 1 año</option>
        <option value="2-5">2 a 5 años</option>
        <option value="6-11">6 a 11 años</option>
        <option value="12-17">12 a 17 años</option>
      </select>
      <button type="button" class="btn btn-sm btn-primary" onclick="aplicarModificarIAPadres()">Actualizar</button>
    </div>
  `;
}

function aplicarModificarIAPadres() {
  const newAge = document.getElementById("mod-pad-age").value;
  document.getElementById("ai-pad-age").value = newAge;
  generarSugerenciaIAPadres(newAge);
}

function rechazarIAPadres() {
  showToast("Sugerencia rechazada. Puedes revisar todas las campañas abajo.");
  cerrarIAPadres();
}

function cerrarIAPadres() {
  document.getElementById("ai-pad-output").innerHTML = "";
}

[padEdadEl, padUbiEl, padFechaEl, padCuposEl].forEach((el) => el.addEventListener("input", renderCampanasPadres));
document.getElementById("btn-reset-padres").addEventListener("click", () => {
  document.getElementById("form-filtros-padres").reset();
  renderCampanasPadres();
  showToast("Filtros de campañas restablecidos.");
});

// ==========================================================================
// MÓDULO 3: ADULTOS MAYORES (WIZARD GUIADO, VOZ, CHEQUEOS Y GLOSARIO)
// ==========================================================================
document.getElementById("btn-font-toggle").addEventListener("click", (e) => {
  const active = document.body.classList.toggle("large-text-mode");
  e.target.setAttribute("aria-pressed", String(active));
  e.target.textContent = active ? "🔍 Tamaño de letra normal" : "🔍 Aumentar tamaño de letra";
  showToast(active ? "Letra ampliada activada." : "Tamaño de letra estándar restaurado.");
});

// Navegación del Wizard Guiado
function goToWizardStep(step) {
  state.wizardStep = step;
  document.querySelectorAll(".wizard-step").forEach((el) => {
    el.hidden = Number(el.dataset.step) !== step;
  });
  document.getElementById("wizard-step-indicator").textContent = `Paso ${step} de 3`;
  document.getElementById("wizard-progress-fill").style.width = `${(step / 3) * 100}%`;

  if (step === 3) {
    const servicio = document.querySelector('input[name="may-servicio"]:checked').value;
    const fecha = document.getElementById("may-fecha").value || "Próximo día hábil";
    const turno = document.getElementById("may-turno").value;
    const modalidad = document.getElementById("may-modalidad").value;
    document.getElementById("wizard-summary-box").innerHTML = `
      <strong>Resumen de tu cita:</strong><br/>
      • <strong>Especialidad:</strong> ${servicio}<br/>
      • <strong>Fecha y turno:</strong> ${fecha} — ${turno}<br/>
      • <strong>Modalidad:</strong> ${modalidad}
    `;
  }
}

document.getElementById("btn-wiz-next-1").addEventListener("click", () => goToWizardStep(2));
document.getElementById("btn-wiz-prev-2").addEventListener("click", () => goToWizardStep(1));
document.getElementById("btn-wiz-next-2").addEventListener("click", () => {
  const fechaInput = document.getElementById("may-fecha");
  if (!fechaInput.value) {
    showToast("⚠️ Por favor selecciona una fecha antes de continuar.");
    fechaInput.focus();
    return;
  }
  goToWizardStep(3);
});
document.getElementById("btn-wiz-prev-3").addEventListener("click", () => goToWizardStep(2));

document.getElementById("form-wizard-mayores").addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("may-nombre").value.trim();
  const telefono = document.getElementById("may-telefono").value.trim();

  if (!nombre || !telefono) {
    showToast("⚠️ Por favor completa tu nombre y teléfono para confirmar.");
    return;
  }

  const servicio = document.querySelector('input[name="may-servicio"]:checked').value;
  const fecha = document.getElementById("may-fecha").value;
  const turno = document.getElementById("may-turno").value;
  const modalidad = document.getElementById("may-modalidad").value;

  state.citasMayores.push({
    id: Date.now(),
    nombre,
    servicio,
    fecha,
    turno,
    modalidad
  });

  renderCitasMayores();
  e.target.reset();
  goToWizardStep(1);
  const msg = `Cita confirmada para ${nombre} en ${servicio} el día ${fecha}.`;
  showToast(`✅ ${msg}`);
  speakText(msg);
});

function renderCitasMayores() {
  document.getElementById("may-citas-count").textContent = state.citasMayores.length;
  const list = document.getElementById("may-citas-list");

  if (state.citasMayores.length === 0) {
    list.innerHTML = `<li class="empty-msg">Aún no has registrado una cita.</li>`;
    return;
  }

  list.innerHTML = state.citasMayores
    .map(
      (c) => `
      <li class="list-item-card">
        <div>
          <strong>${c.servicio}</strong> — Paciente: ${c.nombre}<br/>
          <small>📅 ${c.fecha} | 🕒 ${c.turno} | ${c.modalidad}</small>
        </div>
        <span class="status-badge">Confirmada</span>
      </li>
    `
    )
    .join("");
}

// Chequeos Preventivos y Glosario
function renderChequeosMayores() {
  document.getElementById("may-chequeos-list").innerHTML = CHEQUEOS_MAYORES.map(
    (ch) => `
    <div class="info-item">
      <h4>${ch.titulo} <span class="card-badge">${ch.frecuencia}</span></h4>
      <p>${ch.detalle}</p>
    </div>
  `
  ).join("");
}

function renderGlosario(filtro = "") {
  const term = filtro.toLowerCase();
  const filtrados = GLOSARIO_MEDICO.filter(
    (g) => g.termino.toLowerCase().includes(term) || g.definicion.toLowerCase().includes(term)
  );

  const container = document.getElementById("may-glosario-list");
  if (filtrados.length === 0) {
    container.innerHTML = `<p class="empty-msg">No se encontraron términos con "${filtro}".</p>`;
    return;
  }

  container.innerHTML = filtrados
    .map(
      (g) => `
      <div class="info-item">
        <h4>${g.termino}</h4>
        <p>${g.definicion}</p>
        <button type="button" class="btn btn-sm btn-outline" style="margin-top:0.5rem;" onclick="speakText('${g.termino}: ${g.definicion}')">
          🔊 Escuchar explicación
        </button>
      </div>
    `
    )
    .join("");
}

document.getElementById("glosario-search").addEventListener("input", (e) => renderGlosario(e.target.value));

// Asistente Virtual por Voz (Web Speech API + Simulación Interactiva con Aceptar/Modificar/Rechazar/Cancelar)
function procesarComandoVoz(comando) {
  const statusEl = document.getElementById("voice-status");
  const outputEl = document.getElementById("ai-may-output");
  const cmd = comando.toLowerCase();
  statusEl.textContent = `🗣️ Comando detectado: "${comando}"`;

  if (cmd.includes("cardiologia") || cmd.includes("cardiología") || cmd.includes("cita")) {
    const respuesta = "He preparado una solicitud para Cardiología en turno mañana con acceso preferencial. ¿Deseas aceptar esta configuración en el formulario?";
    speakText(respuesta);
    outputEl.innerHTML = `
      <div class="ai-result-card">
        <h4>🤖 Sugerencia del Asistente de Voz: Cita en Cardiología</h4>
        <p>${respuesta}</p>
        <div class="ai-actions">
          <button type="button" class="btn btn-sm btn-accent" onclick="aceptarVozCita('Cardiología')">✅ Aceptar y pasar al Paso 2</button>
          <button type="button" class="btn btn-sm btn-outline" onclick="mostrarModificarVoz()">✏️ Modificar especialidad</button>
          <button type="button" class="btn btn-sm btn-danger" onclick="cerrarVozOutput()">❌ Rechazar / Cancelar</button>
        </div>
        <div id="ai-may-modify-slot"></div>
      </div>
    `;
  } else if (cmd.includes("chequeo") || cmd.includes("preventivo")) {
    const respuesta = "Te muestro los chequeos preventivos recomendados para tu bienestar.";
    speakText(respuesta);
    document.getElementById("panel-chequeos").scrollIntoView({ behavior: "smooth" });
    outputEl.innerHTML = `
      <div class="ai-result-card">
        <h4>🛡️ Navegación Asistida: Chequeos Preventivos</h4>
        <p>${respuesta}</p>
        <div class="ai-actions">
          <button type="button" class="btn btn-sm btn-outline" onclick="cerrarVozOutput()">Cerrar aviso</button>
        </div>
      </div>
    `;
  } else {
    const termino = GLOSARIO_MEDICO[0];
    const respuesta = `${termino.termino}: ${termino.definicion}`;
    speakText(respuesta);
    document.getElementById("glosario-search").value = "Hipertensión";
    renderGlosario("Hipertensión");
    outputEl.innerHTML = `
      <div class="ai-result-card">
        <h4>📖 Explicación en Lenguaje Claro</h4>
        <p>${respuesta}</p>
        <div class="ai-actions">
          <button type="button" class="btn btn-sm btn-outline" onclick="cerrarVozOutput()">Entendido</button>
        </div>
      </div>
    `;
  }
}

function aceptarVozCita(especialidad) {
  const radio = document.querySelector(`input[name="may-servicio"][value="${especialidad}"]`);
  if (radio) radio.checked = true;
  goToWizardStep(2);
  cerrarVozOutput();
  showToast(`✅ Especialidad "${especialidad}" seleccionada. Elige tu fecha.`);
}

function mostrarModificarVoz() {
  document.getElementById("ai-may-modify-slot").innerHTML = `
    <div class="ai-modify-box">
      <label for="mod-may-spec">Cambiar especialidad:</label>
      <select id="mod-may-spec">
        <option value="Medicina Geriátrica">Medicina Geriátrica</option>
        <option value="Cardiología">Cardiología</option>
        <option value="Control de Presión y Glucosa">Control de Presión y Glucosa</option>
        <option value="Terapia Física y Rehabilitación">Terapia Física</option>
      </select>
      <button type="button" class="btn btn-sm btn-primary" onclick="aceptarVozCita(document.getElementById('mod-may-spec').value)">Aplicar</button>
    </div>
  `;
}

function cerrarVozOutput() {
  document.getElementById("ai-may-output").innerHTML = "";
}

document.querySelectorAll(".voice-sim-cmd").forEach((btn) => {
  btn.addEventListener("click", () => procesarComandoVoz(btn.dataset.cmd));
});

document.getElementById("btn-voice-listen").addEventListener("click", () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const statusEl = document.getElementById("voice-status");

  if (!SpeechRecognition) {
    statusEl.textContent = "ℹ️ Tu navegador no soporta micrófono directo. Usa los botones de comando rápido de la derecha.";
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "es-PE";
  statusEl.textContent = "🎙️ Escuchando... Di por ejemplo: 'Quiero cita en Cardiología'";
  recognition.start();

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    procesarComandoVoz(transcript);
  };

  recognition.onerror = () => {
    statusEl.textContent = "⚠️ No se pudo captar audio. Puedes pulsar cualquiera de los comandos rápidos.";
  };
});

// --------------------------------------------------------------------------
// 5. INICIALIZACIÓN DE LA APLICACIÓN
// --------------------------------------------------------------------------
renderCentrosAdultos();
renderCampanasPadres();
renderChequeosMayores();
renderGlosario();