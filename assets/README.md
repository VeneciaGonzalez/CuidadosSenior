# CuidadosSenior

Bienvenido a CuidadosSenior MiniApp web diseñada para la gestión, agendamiento y control de servicios de atención especializada a
domicilio para adultos mayores. 


Características Clave
See simula el flujo completo de autenticación y persistencia *Front-End* sin dependencias de servidores externos, cumpliendo con
los siguientes requerimientos:

* **Persistencia Local Completa:** Uso estratégico de localStorage para almacenar la base de datos de usuarios y las citas agendadas, 
    y sessionStorage para mantener el estado de la sesión activa de forma temporal.
* **Validaciones de Formularios utilizando JavaScript, impleementando la validación cada campo dinámicamente mediante el DOM.
* **Manejo Dinámico de Roles:** Separación lógica del sistema mediante redirecciones automatizadas basadas en el rol del usuario asignado (admin o paciente).
* **Diseño Adaptable y Estilizado:** Interfaz 100% responsiva construida sobre la grilla de **Bootstrap 5.3.3**, visualización correctaen celulares, tablets
    y computadoras de escritorio.

---

## Arquitectura del Proyecto
El código se encuentra modularizado cumpliendo con las buenas prácticas de desarrollo, separando las utilidades globales de la lógica específica de cada 
pantalla:

text
CuidadosSenior/
├── index.html            # Pantalla de bienvenida pública de la aplicación.
├── login.html            # Formulario de acceso al ecosistema privado.
├── registro.html         # Formulario de creación de cuenta (Rol: paciente).
├── consulta.html         # Panel privado del paciente (Agendamiento de horas).
└── assets/
    ├── css/
    │   └── estilos.css   # Estilos 
    └── js/
        ├── app.js        # Core global: Manejo de Storage, sesiones y validaciones reutilizables.
        ├── login.js      # Captura de credenciales y enrutamiento dinámico por rol.
        ├── registro.js   # Validaciones avanzadas (Regex, duplicados, mayoría de edad).
        └── consulta.js   # Control del panel privado y renderizado dinámico de citas (map).