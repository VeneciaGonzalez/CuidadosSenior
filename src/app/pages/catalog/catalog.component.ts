import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css']
})
export class CatalogComponent implements OnInit {

  formReserva!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.formReserva = this.fb.group({
      servicio: ['', Validators.required],
      fechaReserva: ['', Validators.required],
      bloqueHorario: ['', Validators.required],
      nombrePaciente: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/)
        ]
      ],
      direccion: ['', Validators.required],
      observaciones: ['']
    });
  }

  esInvalido(campo: string): boolean {
    const control = this.formReserva.get(campo);
    return !!(
      control &&
      control.invalid &&
      (control.touched || control.dirty)
    );
  }

  esValido(campo: string): boolean {
    const control = this.formReserva.get(campo);
    return !!(
      control &&
      control.valid &&
      (control.touched || control.dirty)
    );
  }

  onSubmit(): void {

    if (this.formReserva.invalid) {
      this.formReserva.markAllAsTouched();
      return;
    }

    const reserva = this.formReserva.value;

    const reservas =
      JSON.parse(localStorage.getItem('cuidadossenior_reservas') || '[]');

    reservas.push({
      id: Date.now(),
      ...reserva
    });

    localStorage.setItem(
      'cuidadossenior_reservas',
      JSON.stringify(reservas)
    );

    alert('Reserva registrada correctamente');

    this.formReserva.reset();

    this.router.navigate(['/orders']);  // ← redirige a "Mis Reservas"
  }

}