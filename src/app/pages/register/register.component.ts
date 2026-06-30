import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ValidacionService } from '../../services/validacion.service';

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
    confirmarPassword: ['', Validators.required]  // ← este faltaba
  }, {
    validators: this.matchPasswords
  });
  }



  
  // Validador personalizado para chequear la edad (> 18 años)
  validarMayoriaEdad(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const edad = this.validacionService.calcularEdad(control.value);
    return edad >= 18 ? null : { menorEdad: true };
  }

  // Validador personalizado grupal tipado correctamente como FormGroup
  matchPasswords(group: FormGroup): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirmar = group.get('confirmarPassword')?.value;
    return password === confirmar ? null : { noCoincide: true };
  }

  // Métodos auxiliares visuales para los campos
  esInvalido(campo: string): boolean {
    const control = this.formRegistro.get(campo);
    return !!(control && control.invalid && (control.touched || control.dirty));
  }

  esValido(campo: string): boolean {
    const control = this.formRegistro.get(campo);
    return !!(control && control.valid && (control.touched || control.dirty));
  }

  onRegister(): void {

    console.log('Entró al método onRegister');

    console.log(this.formRegistro.value);
    console.log(this.formRegistro.valid);
    console.log(this.formRegistro.errors);
    console.log(this.formRegistro.get('password')?.errors);
    console.log(this.formRegistro.get('confirmarPassword')?.errors);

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

    console.log('Respuesta Registro:', respuesta);
    console.log(
      'Usuarios guardados:',
      localStorage.getItem('cuidadossenior_usuarios')
    );
    

    if (respuesta.ok) {
      this.formRegistro.reset();
      this.router.navigate(['/login'], {
        queryParams: { registrado: 'exito' }
      });
    } else {
      alert(respuesta.mensaje);
    }
    // const respuesta = this.authService.registrar(nuevoUsuario);
    // if (respuesta.ok) {
    //   // Mejora de UX: Limpieza inmediata del estado y redirección
    //   this.formRegistro.reset();
    //   this.router.navigate(['/login'], { queryParams: { registrado: 'exito' } });
    // } else {
    //   alert(respuesta.mensaje);
    // }
  }
}