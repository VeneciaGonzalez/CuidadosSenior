
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  // Claves de almacenamiento privadas del servicio
  private readonly KEY_USUARIOS = 'cuidadossenior_usuarios';
  private readonly KEY_SESION = 'cuidadossenior_sesion';

  // Usuario administrador inicial 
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
    // Al instanciar el servicio se verifica e inicializa la App
    this.inicializarMiniApp();
  }

  inicializarMiniApp(): void {
    let usuarios = this.obtenerUsuarios();
    const existeAdmin = usuarios.some(u => u.correo === this.ADMIN_INICIAL.correo);

    if (!existeAdmin) {
      usuarios.push(this.ADMIN_INICIAL);
      this.guardarUsuarios(usuarios);
    }
  }

  obtenerUsuarios(): any[] {
    const usuarios = localStorage.getItem(this.KEY_USUARIOS);
    return usuarios ? JSON.parse(usuarios) : [];
  }

  guardarUsuarios(usuarios: any[]): void {
    localStorage.setItem(this.KEY_USUARIOS, JSON.stringify(usuarios));
  }

  obtenerSesion(): any {
    const sesion = sessionStorage.getItem(this.KEY_SESION);
    return sesion ? JSON.parse(sesion) : null;
  }

  guardarSesion(usuario: any): void {
    const sesion = {
      logueado: true,
      nombre: usuario.nombre,
      usuario: usuario.usuario,
      correo: usuario.correo,
      rol: usuario.rol
    };
    sessionStorage.setItem(this.KEY_SESION, JSON.stringify(sesion));
  }

  cerrarSesion(): void {
    sessionStorage.removeItem(this.KEY_SESION);
  }
}
