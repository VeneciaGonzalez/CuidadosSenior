import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ValidacionService } from '../../services/validacion.service';

/**
 * Página de registro de nuevos usuarios (pacientes).
 * Usa un formulario reactivo con validadores personalizados
 * para nombre, correo, teléfono, edad mínima y contraseña segura.
 */
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  formRegistro!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private validacionService: ValidacionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.inicializarFormulario();
  }

  /**
   * Construye el formulario reactivo de registro, con validadores
   * personalizados delegados en ValidacionService, más el validador
   * grupal `matchPasswords` para confirmar la contraseña.
   */
  inicializarFormulario(): void {
    this.formRegistro = this.fb.group({
      nombre: ['', [
        Validators.required,
        (control: AbstractControl) => {
          if (!control.value) return null;
          return this.validacionService.esNombreValido(control.value)
            ? null
            : { nombreInvalido: true };
        }
      ]],
      correo: ['', [
        Validators.required,
        Validators.email,
        (control: AbstractControl) => {
          if (!control.value) return null;
          return this.validacionService.esCorreoValido(control.value)
            ? null
            : { correoInvalido: true };
        }
      ]],
      telefono: ['', [
        Validators.required,
        (control: AbstractControl) => {
          if (!control.value) return null;
          return this.validacionService.esTelefonoValido(control.value)
            ? null
            : { telefonoInvalido: true };
        }
      ]],
      fechaNacimiento: ['', [
        Validators.required,
        this.validarMayoriaEdad.bind(this)
      ]],
      usuario: ['', Validators.required],
      password: ['', [
        Validators.required,
        (control: AbstractControl) => {
          if (!control.value) return null;
          return this.validacionService.validarPasswordSegura(control.value)
            ? null
            : { passwordDebil: true };
        }
      ]],
      confirmarPassword: ['', Validators.required]
    }, {
      validators: this.matchPasswords
    });
  }

  /**
   * Validador personalizado: exige que el usuario sea mayor de edad (≥18 años).
   * @param control Control de fecha de nacimiento.
   */
  validarMayoriaEdad(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const edad = this.validacionService.calcularEdad(control.value);
    return edad >= 18 ? null : { menorEdad: true };
  }

  /**
   * Validador grupal: verifica que `password` y `confirmarPassword` coincidan.
   * @param group FormGroup del formulario de registro.
   * @returns `{ noCoincide: true }` si no coinciden, o null si están bien.
   */
  matchPasswords(group: FormGroup): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirmar = group.get('confirmarPassword')?.value;
    return password === confirmar ? null : { noCoincide: true };
  }

  /**
   * Indica si un campo del formulario es inválido y ya fue tocado/modificado.
   * @param campo Nombre del control del formulario.
   */
  esInvalido(campo: string): boolean {
    const control = this.formRegistro.get(campo);
    return !!(control && control.invalid && (control.touched || control.dirty));
  }

  /**
   * Indica si un campo del formulario es válido y ya fue tocado/modificado.
   * @param campo Nombre del control del formulario.
   */
  esValido(campo: string): boolean {
    const control = this.formRegistro.get(campo);
    return !!(control && control.valid && (control.touched || control.dirty));
  }

  /**
   * Valida el formulario y registra al nuevo usuario con rol "paciente".
   * Si el registro es exitoso, redirige al login.
   */
  onRegister(): void {

    if (this.formRegistro.invalid) {
        this.formRegistro.markAllAsTouched();
        return;
    }
    const valores = this.formRegistro.value;

    const nuevoUsuario = {
      nombre: valores.nombre,
      correo: valores.correo.toLowerCase(),
      telefono: valores.telefono,
      fechaNacimiento: valores.fechaNacimiento,
      usuario: valores.usuario,
      password: valores.password,
      rol: 'paciente'
    };

    const respuesta = this.authService.registrar(nuevoUsuario);

    if (respuesta.ok) {
      this.formRegistro.reset();
      this.router.navigate(['/login'], {
        queryParams: { registrado: 'exito' }
      });
    } else {
      alert(respuesta.mensaje);
    }
  }
}