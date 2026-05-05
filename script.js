// ── CONFIGURACIÓN INICIAL ─────────────────────────────
const CUPO_MAXIMO = 15;
let cupos = {
    10: 15,
    12: 15
};

// ── SISTEMA DE RESERVAS ───────────────────────────────
function reservar(hora) {
    if (cupos[hora] > 0) {
        cupos[hora]--;
        actualizarInterfaz(hora);
        actualizarDashboard(hora);
        mostrarModal('exito', hora);
    } else {
        mostrarModal('agotado', hora);
    }
}

function actualizarInterfaz(hora) {
    const cupoTexto = document.getElementById(`cupo-${hora}`);
    const barra = document.getElementById(`bar-${hora}`);
    const boton = document.getElementById(`btn-${hora}`);

    if (cupoTexto && barra) {
        cupoTexto.innerText = cupos[hora];
        const porcentaje = (cupos[hora] / CUPO_MAXIMO) * 100;
        barra.style.width = porcentaje + "%";

        if (cupos[hora] === 0) {
            boton.innerText = "AGOTADO";
            boton.classList.add("sold-out");
            boton.disabled = true;
        }
    }
}

// ── DASHBOARD Y MÉTRICAS ──────────────────────────────
function actualizarDashboard(hora) {
    const totalReservas = (CUPO_MAXIMO - cupos[10]) + (CUPO_MAXIMO - cupos[12]);
    const porcentajeSaturacion = (totalReservas / (CUPO_MAXIMO * 2)) * 100;

    // Actualizar números y barras
    const metricTotal = document.getElementById('metric-total');
    const metricPercent = document.getElementById('metric-percent');
    const metricBar = document.getElementById('metric-bar');

    if (metricTotal) metricTotal.innerText = totalReservas;
    if (metricPercent) metricPercent.innerText = Math.round(porcentajeSaturacion) + "%";
    if (metricBar) metricBar.style.width = porcentajeSaturacion + "%";

    // Agregar al historial
    agregarHistorial(hora);
}

function agregarHistorial(hora) {
    const lista = document.getElementById('historial-lista');
    if (lista) {
        const entrada = document.createElement('div');
        entrada.style.padding = "5px 0";
        entrada.style.borderBottom = "1px solid rgba(255,255,255,0.1)";
        entrada.innerHTML = `> Reserva confirmada: Turno ${hora}:00 HS - ${new Date().toLocaleTimeString()}`;
        lista.prepend(entrada);
    }
}

// ── GESTIÓN DE MODALES ────────────────────────────────
function mostrarModal(tipo, hora) {
    const overlay = document.getElementById('modal-overlay');
    const contenido = document.getElementById('modal-contenido');
    if (!overlay || !contenido) return;

    let mensaje = "";
    if (tipo === 'exito') {
        mensaje = `<h3>¡Reserva Exitosa!</h3><p>Tu lugar para las ${hora}:00 HS ha sido asegurado.</p>`;
    } else {
        mensaje = `<h3>Cupos Agotados</h3><p>El turno de las ${hora}:00 HS ya no tiene espacio disponible.</p>`;
    }

    contenido.innerHTML = mensaje + '<button class="btn btn-primary mt-3" onclick="cerrarModal()">Entendido</button>';
    overlay.classList.add('active');
}

function cerrarModal() {
    document.getElementById('modal-overlay').classList.remove('active');
}

// Cerrar al hacer clic fuera del cuadro blanco
function cerrarModalOverlay(event) {
    if (event.target.id === 'modal-overlay') {
        cerrarModal();
    }
}

// ── LÓGICA DEL FORMULARIO (PROTEGIDA) ──────────────────
// Esta parte solo se ejecuta si el formulario existe (página contacto.html)
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-museo');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Transmisión enviada con éxito al sistema central.');
            this.reset();
        });
    }
});