import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

/**
 * Página de inicio de sesión. Redirige según el rol del usuario
 * autenticado: admin va al panel de administración, paciente al catálogo.
 */
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  formLogin!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  /** Inicializa el formulario reactivo de login. */
  ngOnInit(): void {
    this.formLogin = this.fb.group({
      correo: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  /**
   * Indica si un campo del formulario es inválido y ya fue tocado/modificado.
   * @param campo Nombre del control del formulario.
   */
  esInvalido(campo: string): boolean {
    const control = this.formLogin.get(campo);
    return !!(control && control.invalid && (control.touched || control.dirty));
  }

  /**
   * Indica si un campo del formulario es válido y ya fue tocado/modificado.
   * @param campo Nombre del control del formulario.
   */
  esValido(campo: string): boolean {
    const control = this.formLogin.get(campo);
    return !!(control && control.valid && (control.touched || control.dirty));
  }

  /**
   * Valida el formulario e intenta iniciar sesión.
   * Si es exitoso, redirige según el rol del usuario.
   */
  onLogin(): void {

    if (this.formLogin.invalid) {
      this.formLogin.markAllAsTouched();
      return;
    }

    const { correo, password } = this.formLogin.value;
    const respuesta = this.authService.login(correo, password);

    if (respuesta.ok) {
      if (respuesta.usuario.rol === 'admin') {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/catalog']);
      }
    } else {
      alert(respuesta.mensaje);
    }
  }
}