import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';


interface Usuario {
  nombre: string;
  correo: string;
  rol: string;
}

interface Reserva {
  id: number;
  correoUsuario?: string;
  servicio: string;
  fechaReserva: string;
  bloqueHorario: string;
  nombrePaciente: string;
  direccion: string;
  observaciones?: string;
}

@Component({
  selector: 'app-admin-users',
  templateUrl: './admin-users.component.html',
  styleUrls: ['./admin-users.component.css']
})

export class AdminUsersComponent implements OnInit {

  usuarios: Usuario[] = [];
  reservas: Reserva[] = [];

  /** Texto de búsqueda para filtrar la tabla de usuarios (ngModel). */
  filtroUsuario: string = '';

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.cargarUsuarios();
    this.cargarReservas();
  }

  cargarUsuarios(): void {
    this.usuarios = this.dataService.obtenerUsuarios();
  }

  cargarReservas(): void {
    this.reservas = JSON.parse(localStorage.getItem('cuidadossenior_reservas') || '[]');
  }

  /**
   * Devuelve la lista de usuarios filtrada según lo escrito en el buscador.
   * Usa Two-way Binding (ngModel) desde el template.
   */
  get usuariosFiltrados(): Usuario[] {
    if (!this.filtroUsuario.trim()) {
      return this.usuarios;
    }
    const texto = this.filtroUsuario.toLowerCase();
    return this.usuarios.filter(u => u.nombre.toLowerCase().includes(texto));
  }

  nombreServicio(valor: string): string { /* ...igual que antes... */ 
    const servicios: { [key: string]: string } = {
      domiciliaria: 'Atención Domiciliaria',
      medicamentos: 'Control de Medicamentos',
      acompanamiento: 'Acompañamiento Integral'
    };
    return servicios[valor] || valor;
  }

  nombreBloque(valor: string): string { /* ...igual que antes... */ 
    const bloques: { [key: string]: string } = {
      manana: 'Mañana (08:00 - 13:00)',
      tarde: 'Tarde (13:00 - 18:00)',
      noche: 'Noche (18:00 - 22:00)'
    };
    return bloques[valor] || valor;
  }
}