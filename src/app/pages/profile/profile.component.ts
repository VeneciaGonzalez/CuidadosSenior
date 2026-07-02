import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';

/**
 * Página "Mi Perfil". Muestra los datos del usuario en sesión
 * y permite editarlos mediante un formulario reactivo.
 */
@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  formPerfil!: FormGroup;
  usuarioActual: any = null;
  /** True mientras el formulario está en modo edición (campos habilitados). */
  editando = false;

  constructor(
    private fb: FormBuilder,
    private dataService: DataService,
    private router: Router
  ) {}

  /**
   * Carga los datos de la sesión activa en el formulario.
   * Si no hay sesión, redirige al login.
   */
  ngOnInit(): void {
    const sesion = this.dataService.obtenerSesion();

    if (!sesion) {
      this.router.navigate(['/login']);
      return;
    }

    this.usuarioActual = sesion;

    this.formPerfil = this.fb.group({
      nombre: [{ value: sesion.nombre, disabled: true }, Validators.required],
      correo: [{ value: sesion.correo, disabled: true }, [Validators.required, Validators.email]],
      usuario: [{ value: sesion.usuario, disabled: true }],
      telefono: [{ value: sesion.telefono, disabled: true }, Validators.required],
      fechaNacimiento: [{ value: sesion.fechaNacimiento, disabled: true }, Validators.required],
      rol: [{ value: sesion.rol, disabled: true }]
    });
  }

  /**
   * Indica si un campo del formulario es inválido y ya fue tocado/modificado.
   * @param campo Nombre del control del formulario.
   */
  esInvalido(campo: string): boolean {
    const control = this.formPerfil.get(campo);
    return !!(control && control.invalid && (control.touched || control.dirty));
  }

  /**
   * Indica si un campo del formulario es válido y ya fue tocado/modificado.
   * @param campo Nombre del control del formulario.
   */
  esValido(campo: string): boolean {
    const control = this.formPerfil.get(campo);
    return !!(control && control.valid && (control.touched || control.dirty));
  }

  /** Habilita los campos editables del formulario (modo edición). */
  onEditar(): void {
    this.editando = true;
    this.formPerfil.get('nombre')?.enable();
    this.formPerfil.get('correo')?.enable();
    this.formPerfil.get('telefono')?.enable();
    this.formPerfil.get('fechaNacimiento')?.enable();
  }

  /**
   * Valida y guarda los cambios del perfil en DataService,
   * luego vuelve a deshabilitar el formulario.
   */
  onGuardar(): void {
    if (this.formPerfil.invalid) {
      this.formPerfil.markAllAsTouched();
      return;
    }

    const datosActualizados = {
      ...this.usuarioActual,
      nombre: this.formPerfil.get('nombre')?.value,
      correo: this.formPerfil.get('correo')?.value,
      telefono: this.formPerfil.get('telefono')?.value,
      fechaNacimiento: this.formPerfil.get('fechaNacimiento')?.value
    };

    this.dataService.actualizarUsuario(datosActualizados);
    this.usuarioActual = this.dataService.obtenerSesion();

    this.editando = false;
    this.formPerfil.get('nombre')?.disable();
    this.formPerfil.get('correo')?.disable();
    this.formPerfil.get('telefono')?.disable();
    this.formPerfil.get('fechaNacimiento')?.disable();

    alert('Perfil actualizado correctamente.');
  }

  /** Cancela la edición y restaura los valores originales del perfil. */
  onCancelar(): void {
    this.editando = false;
    this.formPerfil.reset(this.usuarioActual);
    this.formPerfil.get('nombre')?.disable();
    this.formPerfil.get('correo')?.disable();
    this.formPerfil.get('telefono')?.disable();
    this.formPerfil.get('fechaNacimiento')?.disable();
  }
}