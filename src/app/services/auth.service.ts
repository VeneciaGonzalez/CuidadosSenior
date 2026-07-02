import { Injectable } from '@angular/core';
import { DataService } from './data.service';
import { ValidacionService } from './validacion.service';

/**
 * Servicio de autenticación de la aplicación.
 * Gestiona login, registro y cierre de sesión, delegando
 * la persistencia a DataService.
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private dataService: DataService,
    private validacionService: ValidacionService
  ) { }

  /**
   * Intenta iniciar sesión validando correo y contraseña contra
   * la base de usuarios local. Si es exitoso, guarda la sesión.
   * @param correo Correo ingresado por el usuario.
   * @param password Contraseña ingresada por el usuario.
   * @returns Objeto `{ ok, usuario }` si el login es correcto, o `{ ok: false, mensaje }` si falla.
   */
  login(correo: string, password: string): any {
    const usuarios = this.dataService.obtenerUsuarios();

    const usuario = usuarios.find(
      u =>
        u.correo.trim().toLowerCase() === correo.trim().toLowerCase() &&
        u.password === password
    );

    if (!usuario) {
      return {
        ok: false,
        mensaje: 'Correo o contraseña incorrectos.'
      };
    }

    this.dataService.guardarSesion(usuario);

    return {
      ok: true,
      usuario
    };
  }

  /**
   * Registra un nuevo usuario, validando que el correo y el nombre
   * de usuario no existan previamente.
   * @param usuario Datos del nuevo usuario a registrar.
   * @returns Objeto `{ ok: true }` si se registró correctamente, o `{ ok: false, mensaje }` si hay un duplicado.
   */
  registrar(usuario: any): any {
    const usuarios = this.dataService.obtenerUsuarios();

    const correoExiste = usuarios.some(
      u => u.correo.trim().toLowerCase() === usuario.correo.trim().toLowerCase()
    );

    if (correoExiste) {
      return {
        ok: false,
        mensaje: 'Este correo ya existe.'
      };
    }

    const usuarioExiste = usuarios.some(
      u => u.usuario.trim().toLowerCase() === usuario.usuario.trim().toLowerCase()
    );

    if (usuarioExiste) {
      return {
        ok: false,
        mensaje: 'El nombre de usuario ya existe.'
      };
    }

    usuarios.push(usuario);
    this.dataService.guardarUsuarios(usuarios);

    return {
      ok: true
    };
  }

  /** Cierra la sesión activa delegando en DataService. */
  logout(): void {
    this.dataService.cerrarSesion();
  }
}