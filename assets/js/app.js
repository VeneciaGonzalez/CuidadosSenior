
//Claves de almacenamiento 
const KEY_USUARIOS = "cuidadossenior_usuarios";
const KEY_SESION = "cuidadossenior_sesion";

//Usuario administrador inicial 
const ADMIN_INICIAL = {
  nombre: "Administrador del Sistema",
  usuario: "admin",
  correo: "admin@cuidadossenior.cl",
  telefono: "999999999",
  fechaNacimiento: "1990-01-01",
  password: "Admin123*",
  rol: "admin"
};

function inicializarMiniApp() {
  let usuarios = obtenerUsuarios();
  const existeAdmin = usuarios.some(u => u.correo === ADMIN_INICIAL.correo);

  if (!existeAdmin) {
    usuarios.push(ADMIN_INICIAL);
    guardarUsuarios(usuarios);
  }
}

function obtenerUsuarios() {
  return JSON.parse(localStorage.getItem(KEY_USUARIOS)) || [];
}

function guardarUsuarios(usuarios) {
  localStorage.setItem(KEY_USUARIOS, JSON.stringify(usuarios));
}

function obtenerSesion() {
  return JSON.parse(sessionStorage.getItem(KEY_SESION));
}

function guardarSesion(usuario) {
  const sesion = {
    logueado: true,
    nombre: usuario.nombre,
    usuario: usuario.usuario,
    correo: usuario.correo,
    rol: usuario.rol
  };
  sessionStorage.setItem(KEY_SESION, JSON.stringify(sesion));
}

function cerrarSesion() {
  sessionStorage.removeItem(KEY_SESION);
  window.location.href = "login.html";
}


// validaciones 
// Valida texto vacío
function estaVacio(valor) {
  return !valor || valor.trim() === "";
}

//nombre solo letras y espacios
function esNombreValido(nombre) {
  const patronNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
  return patronNombre.test(nombre);
}

// Valida formato teléfono solo números, entre 8 y 15 dígitos
function esTelefonoValido(telefono) {
  const patronTelefono = /^\d{8,15}$/;
  return patronTelefono.test(telefono);
}

// Valida formato correo 
function esCorreoValido(correo) {
  const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return patronCorreo.test(correo);
}

// se calcula la edad de auerdo a fecha nacimiento
function calcularEdad(fechaNacimiento) {
  const hoy = new Date();
  const cumpleanos = new Date(fechaNacimiento);
  let edad = hoy.getFullYear() - cumpleanos.getFullYear();
  const mes = hoy.getMonth() - cumpleanos.getMonth();

  if (mes < 0 || (mes === 0 && hoy.getDate() < cumpleanos.getDate())) {
    edad--;
  }
  return edad;
}

// Valida bcontraseña
function validarPasswordSegura(password) {
  const largoCorrecto = password.length >= 8 && password.length <= 16;
  const tieneMayuscula = /[A-Z]/.test(password);
  const tieneMinuscula = /[a-z]/.test(password);
  const tieneNumero = /\d/.test(password);
  const tieneEspecial = /[!@#$%&*]/.test(password);

  return largoCorrecto && tieneMayuscula && tieneMinuscula && tieneNumero && tieneEspecial;
}

// campos válidos o inválidos (Visuales de Bootstrap)
function marcarInvalido(idCampo, idError, mensaje) {
  const campo = document.getElementById(idCampo);
  const error = document.getElementById(idError);
  if (campo) {
    campo.classList.add("is-invalid");
    campo.classList.remove("is-valid");
  }
  if (error) {
    error.textContent = mensaje;
  }
}

function marcarValido(idCampo, idError) {
  const campo = document.getElementById(idCampo);
  const error = document.getElementById(idError);
  if (campo) {
    campo.classList.remove("is-invalid");
    campo.classList.add("is-valid");
  }
  if (error) {
    error.textContent = "";
  }
}

// Evento global al cargar la página
document.addEventListener("DOMContentLoaded", function () {
  inicializarMiniApp();
});