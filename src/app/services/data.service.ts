import { Injectable } from '@angular/core';

/**
 * Servicio central de persistencia de la aplicación.
 * Administra usuarios y sesión activa usando localStorage y sessionStorage
 * como base de datos local (no hay backend real en este proyecto).
 */
@Injectable({
  providedIn: 'root'
})
export class DataService {
  private readonly KEY_USUARIOS = 'cuidadossenior_usuarios';
  private readonly KEY_SESION = 'cuidadossenior_sesion';

  /** Usuario administrador que se crea automáticamente si no existe al iniciar la app. */
  private readonly ADMIN_INICIAL = {
    nombre: 'Administrador del Sistema',
    usuario: 'admin',
    correo: 'admin@cuidadossenior.cl',
    telefono: '999999999',
    fechaNacimiento: '1990-01-01',
    password: 'Admin123*',
    rol: 'admin'
  };

  constructor() {
    this.inicializarMiniApp();
  }

  /**
   * Verifica que exista un usuario administrador en localStorage.
   * Si no existe, lo crea a partir de ADMIN_INICIAL.
   * Se ejecuta automáticamente al instanciar el servicio.
   */
  inicializarMiniApp(): void {
    let usuarios = this.obtenerUsuarios();
    const existeAdmin = usuarios.some(u => u.correo === this.ADMIN_INICIAL.correo);

    if (!existeAdmin) {
      usuarios.push(this.ADMIN_INICIAL);
      this.guardarUsuarios(usuarios);
    }
  }

  /**
   * Obtiene la lista completa de usuarios registrados.
   * @returns Arreglo de usuarios, o un arreglo vacío si no hay ninguno guardado.
   */
  obtenerUsuarios(): any[] {
    const usuarios = localStorage.getItem(this.KEY_USUARIOS);
    return usuarios ? JSON.parse(usuarios) : [];
  }

  /**
   * Sobrescribe la lista completa de usuarios en localStorage.
   * @param usuarios Arreglo de usuarios a guardar.
   */
  guardarUsuarios(usuarios: any[]): void {
    localStorage.setItem(this.KEY_USUARIOS, JSON.stringify(usuarios));
  }

  /**
   * Obtiene la sesión activa desde sessionStorage.
   * @returns El objeto de sesión, o null si no hay ningún usuario logueado.
   */
  obtenerSesion(): any {
    const sesion = sessionStorage.getItem(this.KEY_SESION);
    return sesion ? JSON.parse(sesion) : null;
  }

  /**
   * Guarda los datos del usuario autenticado en sessionStorage,
   * marcando la sesión como iniciada.
   * @param usuario Usuario que acaba de iniciar sesión.
   */
  guardarSesion(usuario: any): void {
    const sesion = {
      logueado: true,
      nombre: usuario.nombre,
      usuario: usuario.usuario,
      correo: usuario.correo,
      telefono: usuario.telefono,
      fechaNacimiento: usuario.fechaNacimiento,
      rol: usuario.rol
    };
    sessionStorage.setItem(this.KEY_SESION, JSON.stringify(sesion));
  }

  /** Elimina la sesión activa de sessionStorage (logout). */
  cerrarSesion(): void {
    sessionStorage.removeItem(this.KEY_SESION);
  }

  /**
   * Actualiza los datos de un usuario existente (identificado por su username)
   * tanto en la lista de usuarios como en la sesión activa.
   * @param usuarioActualizado Objeto con los campos nuevos del usuario. Debe incluir `usuario` para poder ubicarlo.
   */
  actualizarUsuario(usuarioActualizado: any): void {
    const usuarios = this.obtenerUsuarios();
    const index = usuarios.findIndex(u => u.usuario === usuarioActualizado.usuario);

    if (index !== -1) {
      usuarios[index] = { ...usuarios[index], ...usuarioActualizado };
      this.guardarUsuarios(usuarios);
      this.guardarSesion(usuarios[index]);
    }
  }
}