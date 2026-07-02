import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';

/** Representa una reserva de servicio agendada por un paciente. */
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

/**
 * Página "Mis Reservas". Muestra las reservas del usuario en sesión
 * (o todas, si el usuario es administrador) y permite eliminarlas.
 */
@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent implements OnInit {

  reservas: Reserva[] = [];

  constructor(
    private dataService: DataService
  ) {}

  /**
   * Carga las reservas desde localStorage. Si el usuario es admin,
   * muestra todas; si es paciente, filtra solo las suyas por correo.
   */
  ngOnInit(): void {
    const sesion = this.dataService.obtenerSesion();

    const reservas =
      JSON.parse(localStorage.getItem('cuidadossenior_reservas') || '[]');

    if (sesion.rol === 'admin') {
      this.reservas = reservas;
    } else {
      this.reservas = reservas.filter(
        (r: any) => r.correoUsuario === sesion.correo
      );
    }
  }

  /**
   * Traduce el código interno de un servicio a un texto legible.
   * @param valor Código del servicio (ej. 'domiciliaria').
   * @returns Nombre legible del servicio.
   */
  nombreServicio(valor: string): string {
    const servicios: { [key: string]: string } = {
      domiciliaria: 'Atención Domiciliaria',
      medicamentos: 'Control de Medicamentos',
      acompanamiento: 'Acompañamiento Integral'
    };
    return servicios[valor] || valor;
  }

  /**
   * Traduce el código interno de un bloque horario a un texto legible.
   * @param valor Código del bloque (ej. 'manana').
   * @returns Nombre legible del bloque horario, con el rango de horas.
   */
  nombreBloque(valor: string): string {
    const bloques: { [key: string]: string } = {
      manana: 'Mañana (08:00 - 13:00)',
      tarde: 'Tarde (13:00 - 18:00)',
      noche: 'Noche (18:00 - 22:00)'
    };
    return bloques[valor] || valor;
  }

  /**
   * Elimina una reserva de la lista y persiste el cambio en localStorage.
   * @param id Identificador de la reserva a eliminar.
   */
  eliminarReserva(id: number): void {
    this.reservas = this.reservas.filter(r => r.id !== id);
    localStorage.setItem('cuidadossenior_reservas', JSON.stringify(this.reservas));
  }
}