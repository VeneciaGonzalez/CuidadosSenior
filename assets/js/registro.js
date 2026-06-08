document.addEventListener("DOMContentLoaded", function () {
  const formRegistro = document.getElementById("formRegistro");

  if (!formRegistro) return;

  formRegistro.addEventListener("submit", function (event) {
    event.preventDefault();

    // se capturan y se lipian los inputs
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim().toLowerCase();
    const telefono = document.getElementById("telefono").value.trim();
    const fechaNacimiento = document.getElementById("fechaNacimiento").value;
    const usuario = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value;
    const confirmarPassword = document.getElementById("confirmarPassword").value;

    let formularioValido = true;

    // Valida nombre completo
    if (estaVacio(nombre)) {
      marcarInvalido("nombre", "errorNombre", "El nombre completo es obligatorio.");
      formularioValido = false;
    } else if (!esNombreValido(nombre)) {
      marcarInvalido("nombre", "errorNombre", "El nombre solo puede contener letras y espacios.");
      formularioValido = false;
    } else {
      marcarValido("nombre", "errorNombre");
    }

    // valida correo 
    if (estaVacio(correo)) {
      marcarInvalido("correo", "errorCorreo", "El correo electrónico es obligatorio.");
      formularioValido = false;
    } else if (!esCorreoValido(correo)) {
      marcarInvalido("correo", "errorCorreo", "El formato del correo no es válido (ejemplo@dominio.cl).");
      formularioValido = false;
    } else {
      marcarValido("correo", "errorCorreo");
    }

    //Valida teléfono
    if (estaVacio(telefono)) {
      marcarInvalido("telefono", "errorTelefono", "El teléfono es obligatorio.");
      formularioValido = false;
    } else if (!esTelefonoValido(telefono)) {
      marcarInvalido("telefono", "errorTelefono", "El teléfono debe contener solo números (entre 8 y 15 dígitos).");
      formularioValido = false;
    } else {
      marcarValido("telefono", "errorTelefono");
    }

    //Valida fecha nacimiento --> mayor de 18 
    if (estaVacio(fechaNacimiento)) {
      marcarInvalido("fechaNacimiento", "errorFechaNacimiento", "La fecha de nacimiento es obligatoria.");
      formularioValido = false;
    } else if (calcularEdad(fechaNacimiento) < 18) {
      marcarInvalido("fechaNacimiento", "errorFechaNacimiento", "Debes ser mayor de 13 años para registrarte.");
      formularioValido = false;
    } else {
      marcarValido("fechaNacimiento", "errorFechaNacimiento");
    }

    // Valida nombre usuario
    if (estaVacio(usuario)) {
      marcarInvalido("usuario", "errorUsuario", "El nombre de usuario es obligatorio.");
      formularioValido = false;
    } else {
      marcarValido("usuario", "errorUsuario");
    }

    // valida contraseña segura
    if (estaVacio(password)) {
      marcarInvalido("password", "errorPassword", "La contraseña es obligatoria.");
      formularioValido = false;
    } else if (!validarPasswordSegura(password)) {
      marcarInvalido(
        "password",
        "errorPassword",
        "Debe tener 8-16 caracteres, incluir mayúscula, minúscula, un número y un carácter especial (!@#$%&*)."
      );
      formularioValido = false;
    } else {
      marcarValido("password", "errorPassword");
    }

    // confirmación Contraseña
    if (estaVacio(confirmarPassword)) {
      marcarInvalido("confirmarPassword", "errorConfirmar", "Debes confirmar tu contraseña.");
      formularioValido = false;
    } else if (password !== confirmarPassword) {
      marcarInvalido("confirmarPassword", "errorConfirmar", "Las contraseñas no coinciden.");
      formularioValido = false;
    } else {
      marcarValido("confirmarPassword", "errorConfirmar");
    }


    //validación local 
    if (!formularioValido) {
      return;
    }

    // Duplicados localStorage
    const usuarios = obtenerUsuarios();

    const correoExiste = usuarios.some(u => u.correo === correo);
    if (correoExiste) {
      marcarInvalido("correo", "errorCorreo", "Este correo ya se encuentra registrado.");
      return;
    }

    const usuarioExiste = usuarios.some(u => u.usuario.toLowerCase() === usuario.toLowerCase());
    if (usuarioExiste) {
      marcarInvalido("usuario", "errorUsuario", "Este nombre de usuario ya está en uso.");
      return;
    }

    //todos los campos
    const nuevoUsuario = {
      nombre: nombre,
      correo: correo,
      telefono: telefono,
      fechaNacimiento: fechaNacimiento,
      usuario: usuario,
      password: password,
      rol: "paciente" // Rol base asignado por defecto al usuario no admin
    };

    // Guardar en LocalStorage y redirección
    usuarios.push(nuevoUsuario);
    guardarUsuarios(usuarios);

    alert("¡Registro completado con éxito! Bienvenido a CuidadosSenior.");
    window.location.href = "login.html";
  });

});