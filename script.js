// ============================================================
//  ECO-SAPIENS — Sistema de Reservas con Modal
// ============================================================

const CUPO_MAXIMO = 15;

// Estado de cupos por turno
const cupos = {
  10: CUPO_MAXIMO,
  12: CUPO_MAXIMO
};

// ── RESERVAR ─────────────────────────────────────────────────
function reservar(hora) {
  if (cupos[hora] <= 0) {
    mostrarModal('error', hora);
    return;
  }

  // Descontar cupo
  cupos[hora]--;

  // Actualizar número visible
  const spanCupo = document.getElementById(`cupo-${hora}`);
  if (spanCupo) spanCupo.textContent = cupos[hora];

  // Actualizar barra de capacidad
  const bar = document.getElementById(`bar-${hora}`);
  if (bar) {
    const porcentaje = (cupos[hora] / CUPO_MAXIMO) * 100;
    bar.style.width = porcentaje + '%';

    // Cambiar color de la barra según disponibilidad
    if (porcentaje <= 20) {
      bar.style.background = 'linear-gradient(90deg, #ff3c50, #ff6075)';
      bar.style.boxShadow = '0 0 6px #ff3c50';
    } else if (porcentaje <= 50) {
      bar.style.background = 'linear-gradient(90deg, #ffc947, #ffdb80)';
      bar.style.boxShadow = '0 0 6px #ffc947';
    }
  }

  // Si se agotó el cupo, bloquear el botón
  if (cupos[hora] === 0) {
    bloquearBoton(hora);
    mostrarModal('agotado', hora);
  } else {
    mostrarModal('exito', hora);
  }
}

// ── BLOQUEAR BOTÓN ────────────────────────────────────────────
function bloquearBoton(hora) {
  const btn = document.getElementById(`btn-${hora}`);
  if (!btn) return;

  btn.disabled = true;
  btn.classList.add('sold-out');
  btn.setAttribute('data-status', 'AGOTADO');
  btn.textContent = 'Sin Lugares';
}

// ── MOSTRAR MODAL ─────────────────────────────────────────────
function mostrarModal(tipo, hora) {
  const overlay  = document.getElementById('modal-overlay');
  const modal    = document.getElementById('modal');
  const contenido = document.getElementById('modal-contenido');

  const horaNombre = hora === 10 ? '10:00 AM' : '12:00 PM';
  const cuposRestantes = cupos[hora];

  let html = '';

  if (tipo === 'exito') {
    modal.className = 'modal modal--success';
    html = `
      <div class="modal-icon modal-icon--success">✓</div>
      <h3 class="modal-title">¡Reserva Confirmada!</h3>
      <div class="modal-body">
        <p>Tu lugar para el turno de las <strong style="color: var(--cyan)">${horaNombre}</strong> ha sido registrado con éxito.</p>
        <br>
        <span class="modal-detail modal-detail--success">
          ◈ Cupos restantes: ${cuposRestantes} / ${CUPO_MAXIMO}
        </span>
      </div>
      <button class="btn btn-primary" style="width:100%" onclick="event.stopPropagation(); cerrarModal()">
        Aceptar
      </button>
    `;

  } else if (tipo === 'agotado') {
    modal.className = 'modal modal--success';
    html = `
      <div class="modal-icon modal-icon--success">✓</div>
      <h3 class="modal-title">¡Último Lugar Reservado!</h3>
      <div class="modal-body">
        <p>Obtuviste el <strong style="color: var(--emerald)">último cupo disponible</strong> para el turno de las <strong style="color: var(--cyan)">${horaNombre}</strong>.</p>
        <br>
        <span class="modal-detail modal-detail--error">
          ⊗ Turno cerrado — cupo completo
        </span>
      </div>
      <button class="btn btn-primary" style="width:100%" onclick="event.stopPropagation(); cerrarModal()">
        Aceptar
      </button>
    `;

  } else if (tipo === 'error') {
    modal.className = 'modal modal--error';
    html = `
      <div class="modal-icon modal-icon--error">✕</div>
      <h3 class="modal-title" style="color: #ff6075">Sin Lugares Disponibles</h3>
      <div class="modal-body">
        <p>El turno de las <strong style="color: var(--cyan)">${horaNombre}</strong> ya no tiene cupos disponibles.</p>
        <br>
        <p>Probá reservar en otro horario o volvé a intentarlo otro día.</p>
        <br>
        <span class="modal-detail modal-detail--error">
          ⊗ Capacidad máxima alcanzada
        </span>
      </div>
      <button class="btn btn-primary" style="width:100%;background:#ff3c50;box-shadow:0 0 20px rgba(255,60,80,0.4)" onclick="event.stopPropagation(); cerrarModal()">
        Entendido
      </button>
    `;
  }

  contenido.innerHTML = html;
  overlay.classList.add('active');

  // Cerrar con tecla Escape
  document.addEventListener('keydown', cerrarConEscape);
}

// ── CERRAR MODAL ──────────────────────────────────────────────
function cerrarModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('active');
  document.removeEventListener('keydown', cerrarConEscape);
}

// Cerrar al hacer click fuera del modal (en el overlay)
function cerrarModalOverlay(event) {
  if (event.target === document.getElementById('modal-overlay')) {
    cerrarModal();
  }
}

// Cerrar con Escape
function cerrarConEscape(event) {
  if (event.key === 'Escape') cerrarModal();
}

// ── FORMULARIO DE CONTACTO ────────────────────────────────────
document.getElementById('form-museo').addEventListener('submit', function(e) {
  e.preventDefault();

  const nombre  = document.getElementById('nombre').value.trim();
  const email   = document.getElementById('email').value.trim();

  if (!nombre || !email) return;

  const overlay   = document.getElementById('modal-overlay');
  const modal     = document.getElementById('modal');
  const contenido = document.getElementById('modal-contenido');

  modal.className = 'modal modal--success';
  contenido.innerHTML = `
    <div class="modal-icon modal-icon--success">✉</div>
    <h3 class="modal-title">¡Mensaje Enviado!</h3>
    <div class="modal-body">
      <p>Gracias, <strong style="color: var(--cyan)">${nombre}</strong>. Tu mensaje fue recibido.</p>
      <p>Te responderemos a <strong style="color: var(--emerald)">${email}</strong> a la brevedad.</p>
    </div>
    <button class="btn btn-primary" style="width:100%" onclick="event.stopPropagation(); cerrarModal()">
      Aceptar
    </button>
  `;

  overlay.classList.add('active');
  document.addEventListener('keydown', cerrarConEscape);

  // Limpiar formulario
  this.reset();
});
