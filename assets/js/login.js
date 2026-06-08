document.addEventListener("DOMContentLoaded", function () {
  const formLogin = document.getElementById("formLogin");

  if (!formLogin) return;

  formLogin.addEventListener("submit", function (event) {
    event.preventDefault();

    const correo = document.getElementById("correo").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    let formularioValido = true;

    // correo
    if (estaVacio(correo)) {
      marcarInvalido("correo", "errorCorreo", "Debes ingresar tu correo.");
      formularioValido = false;
    } else if (!esCorreoValido(correo)) {
      marcarInvalido("correo", "errorCorreo", "Ingresa un correo válido.");
      formularioValido = false;
    } else {
      marcarValido("correo", "errorCorreo");
    }

    // password
    if (estaVacio(password)) {
      marcarInvalido("password", "errorPassword", "Debes ingresar tu contraseña.");
      formularioValido = false;
    } else {
      marcarValido("password", "errorPassword");
    }

    if (!formularioValido) return;

    //coincidencia base datos local
    const usuarios = obtenerUsuarios();
    const usuarioEncontrado = usuarios.find(u => u.correo === correo && u.password === password);

    if (!usuarioEncontrado) {
      marcarInvalido("correo", "errorCorreo", "Correo o contraseña incorrectos.");
      marcarInvalido("password", "errorPassword", "Correo o contraseña incorrectos.");
      return;
    }

    //sesión temporal en sessionStorage
    guardarSesion(usuarioEncontrado);

    // ruta dinamica por rol asignado
    if (usuarioEncontrado.rol === "admin") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "consulta.html";
    }
  });
});