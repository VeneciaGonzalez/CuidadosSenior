import { Component, EventEmitter, Input, Output } from '@angular/core';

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
 * Componente hijo que representa una fila de la tabla de reservas.
 * Recibe la reserva desde el componente padre (@Input) y notifica
 * hacia arriba cuando el usuario decide eliminarla (@Output).
 */
@Component({
  selector: '[app-reserva-item]', // selector de atributo: se usa como <tr app-reserva-item>
  templateUrl: './reserva-item.component.html',
  styleUrl: './reserva-item.component.css',
  standalone: false
})
export class ReservaItemComponent {

  /** Reserva a mostrar en esta fila. Recibida desde el componente padre. */
  @Input() reserva!: Reserva;

  /** Nombre legible del servicio, recibido ya traducido desde el padre. */
  @Input() nombreServicio!: string;

  /** Nombre legible del bloque horario, recibido ya traducido desde el padre. */
  @Input() nombreBloque!: string;

  /** Evento emitido hacia el padre cuando se hace click en "Eliminar", con el id de la reserva. */
  @Output() eliminar = new EventEmitter<number>();

  onEliminar(): void {
    this.eliminar.emit(this.reserva.id);
  }
}
