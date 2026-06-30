import { Component, OnInit } from '@angular/core';

interface Reserva {
  id: number;
  servicio: string;
  fechaReserva: string;
  bloqueHorario: string;
  nombrePaciente: string;
  direccion: string;
  observaciones?: string;
}

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent implements OnInit {

  reservas: Reserva[] = [];

  ngOnInit(): void {
    const datos = localStorage.getItem('cuidadossenior_reservas');

    if (datos) {
      this.reservas = JSON.parse(datos);
    }
  }

  // Traduce el value del select a un texto legible para la tabla
  nombreServicio(valor: string): string {
    const servicios: { [key: string]: string } = {
      domiciliaria: 'Atención Domiciliaria',
      medicamentos: 'Control de Medicamentos',
      acompanamiento: 'Acompañamiento Integral'
    };
    return servicios[valor] || valor;
  }

  nombreBloque(valor: string): string {
    const bloques: { [key: string]: string } = {
      manana: 'Mañana (08:00 - 13:00)',
      tarde: 'Tarde (13:00 - 18:00)',
      noche: 'Noche (18:00 - 22:00)'
    };
    return bloques[valor] || valor;
  }

  // Permite eliminar una reserva desde la tabla
  eliminarReserva(id: number): void {
    this.reservas = this.reservas.filter(r => r.id !== id);
    localStorage.setItem('cuidadossenior_reservas', JSON.stringify(this.reservas));
  }
}