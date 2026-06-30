import { Injectable } from '@angular/core';
import { DataService } from './data.service';
import { ValidacionService } from './validacion.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private dataService: DataService,
    private validacionService: ValidacionService
  ) { }

  /**
   * Paso 2: Iniciar Sesión
   * Busca al usuario en la base de datos local y, si coincide, guarda la sesión.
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

    // Guarda la sesión en el sessionStorage a través del DataService
    this.dataService.guardarSesion(usuario);

    return {
      ok: true,
      usuario
    };
  }

  /**
   * Paso 3: Registrar un nuevo usuario
   * Verifica duplicados de correo y nombre de usuario antes de guardarlo.
   */
  registrar(usuario: any): any {
    const usuarios = this.dataService.obtenerUsuarios();

    // 1. Verificar si el correo ya está registrado
    const correoExiste = usuarios.some(
      u => u.correo.trim().toLowerCase() === usuario.correo.trim().toLowerCase()
    );

    if (correoExiste) {
      return {
        ok: false,
        mensaje: 'Este correo ya existe.'
      };
    }

    // 2. Verificar si el nombre de usuario ya existe (ignorando mayúsculas/minúsculas)
    const usuarioExiste = usuarios.some(
      u => u.usuario.trim().toLowerCase() === usuario.usuario.trim().toLowerCase()
    );

    if (usuarioExiste) {
      return {
        ok: false,
        mensaje: 'El nombre de usuario ya existe.'
      };
    }

    // 3. Si pasa las validaciones, se agrega y se guarda
    usuarios.push(usuario);
    this.dataService.guardarUsuarios(usuarios);

    return {
      ok: true
    };
  }

  /**
   * Método complementario para cerrar sesión de manera segura
   */
  logout(): void {
    this.dataService.cerrarSesion();
  }
}