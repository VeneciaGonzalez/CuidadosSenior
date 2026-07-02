import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';

/**
 * Barra de navegación global de la aplicación.
 * Muestra distintos enlaces según el estado de sesión y el rol
 * del usuario logueado (visitante, paciente o admin).
 */
@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
  standalone: false
})
export class NavbarComponent {

  constructor(
    public dataService: DataService,
    private router: Router
  ) {}

  /** Sesión activa actual, o null si no hay usuario logueado. */
  get sesion(): any {
    return this.dataService.obtenerSesion();
  }

  /** True si el usuario logueado tiene rol de administrador. */
  get esAdmin(): boolean {
    return this.sesion?.rol === 'admin';
  }

  /** True si el usuario logueado tiene rol de paciente. */
  get esPaciente(): boolean {
    return this.sesion?.rol === 'paciente';
  }

  /** Cierra la sesión activa y redirige al login. */
  onLogout(): void {
    this.dataService.cerrarSesion();
    this.router.navigate(['/login']);
  }
}