document.addEventListener("DOMContentLoaded", function () {
  //rol paciente de CuidadosSenior
  const sesion = protegerPagina(["paciente"]);
  if (!sesion) return;

  document.getElementById("mensajeBienvenida").textContent = 
    `Hola, ${sesion.nombre}. Planifica tu próxima atención especializada desde este espacio.`;

  const formConsulta = document.getElementById("formConsulta");

  formConsulta.addEventListener("submit", function (event) {
    event.preventDefault();

    const fecha = document.getElementById("fechaAtencion").value;
    const hora = document.getElementById("horaAtencion").value;
    const servicio = document.getElementById("tipoServicio").value;

    let formularioValido = true;

    if (estaVacio(fecha)) {
      marcarInvalido("fechaAtencion", "errorFecha", "La fecha de atención es requerida.");
      formularioValido = false;
    } else {
      marcarValido("fechaAtencion", "errorFecha");
    }

    if (estaVacio(hora)) {
      marcarInvalido("horaAtencion", "errorHora", "La hora de atención es requerida.");
      formularioValido = false;
    } else {
      marcarValido("horaAtencion", "errorHora");
    }

    if (estaVacio(servicio)) {
      marcarInvalido("tipoServicio", "errorServicio", "Debe elegir un servicio médico.");
      formularioValido = false;
    } else {
      marcarValido("tipoServicio", "errorServicio");
    }

    if (!formularioValido) return;

    // persistencia en LocalStorage
    const consultas = obtenerConsultas();

    const nuevaReserva = {
      id: Date.now(),
      correoUsuario: sesion.correo,
      nombreUsuario: sesion.nombre,
      asunto: servicio, // Mapeado para mantener consistencia con app.js del profesor
      detalle: `Cita programada para el día ${fecha} a las ${hora} hrs.`,
      fecha: new Date().toLocaleString("es-CL")
    };

    consultas.push(nuevaReserva);
    guardarConsultas(consultas);

    // limpiar estados 
    formConsulta.reset();
    document.getElementById("fechaAtencion").classList.remove("is-valid");
    document.getElementById("horaAtencion").classList.remove("is-valid");
    document.getElementById("tipoServicio").classList.remove("is-valid");

    // lista actualizada
    mostrarConsultasUsuario();
  });

  // reservas existentes del usuario  
  mostrarConsultasUsuario();
});

function mostrarConsultasUsuario() {
  const sesion = obtenerSesion();
  const contenedor = document.getElementById("listaConsultasUsuario");
  if (!contenedor || !sesion) return;

  const consultas = obtenerConsultas();
  // Filtra horas deel usuario en sesión
  const citasDelUsuario = consultas.filter(c => c.correoUsuario === sesion.correo);

  if (citasDelUsuario.length === 0) {
    contenedor.innerHTML = `<div class="alert alert-light text-center border">No registras atenciones agendadas para este usuario.</div>`;
    return;
  }

  contenedor.innerHTML = citasDelUsuario.map(cita => `
    <div class="card card-body mb-2 border-start border-success border-4 shadow-sm bg-white">
      <h5 class="fw-bold mb-1 text-dark">${cita.asunto}</h5>
      <p class="mb-2 text-muted small">${cita.detalle}</p>
      <div class="text-end">
        <span class="badge bg-light text-dark border style="font-size: 0.75rem;">Generada: ${cita.fecha}</span>
      </div>
    </div>
  `).join("");
}