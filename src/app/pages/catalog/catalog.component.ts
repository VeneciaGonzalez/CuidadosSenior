import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';

/**
 * Página "Agendar Servicio de Cuidado". Contiene el formulario reactivo
 * para crear una nueva reserva, asociada al usuario en sesión.
 */
@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css']
})
export class CatalogComponent implements OnInit {

  formReserva!: FormGroup;
  fechaMinima: string = '';
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private dataService: DataService
  ) {}

  /** Inicializa el formulario reactivo de la reserva con sus validaciones. */
  ngOnInit(): void {

    this.fechaMinima = new Date().toISOString().split('T')[0];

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

  /**
   * Indica si un campo del formulario es inválido y ya fue tocado/modificado.
   * @param campo Nombre del control del formulario.
   */
  esInvalido(campo: string): boolean {
    const control = this.formReserva.get(campo);
    return !!(
      control &&
      control.invalid &&
      (control.touched || control.dirty)
    );
  }


  
  /**
   * Indica si un campo del formulario es válido y ya fue tocado/modificado.
   * @param campo Nombre del control del formulario.
   */
  esValido(campo: string): boolean {
    const control = this.formReserva.get(campo);
    return !!(
      control &&
      control.valid &&
      (control.touched || control.dirty)
    );
  }


  fechaPasada(): boolean {

    const fecha = this.formReserva.get('fechaReserva')?.value;

    if (!fecha) {
      return false;
    }

    return fecha < this.fechaMinima;
  }


  /**
   * Valida el formulario, construye la reserva asociándola al correo
   * del usuario en sesión, y la persiste en localStorage.
   */
onSubmit(): void {
    if (this.formReserva.invalid || this.fechaPasada()) {
      this.formReserva.markAllAsTouched();
      return;
    }

    const reserva = this.formReserva.value;

    const reservas =
      JSON.parse(localStorage.getItem('cuidadossenior_reservas') || '[]');

    const sesion = this.dataService.obtenerSesion();

    reservas.push({
      id: Date.now(),
      correoUsuario: sesion.correo,
      ...reserva
    });

    localStorage.setItem(
      'cuidadossenior_reservas',
      JSON.stringify(reservas)
    );

    alert('Reserva registrada correctamente');

    this.formReserva.reset();

    this.router.navigate(['/orders']);
  }

}