import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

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

  ngOnInit(): void {
    this.formLogin = this.fb.group({
      correo: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  esInvalido(campo: string): boolean {
    const control = this.formLogin.get(campo);
    return !!(control && control.invalid && (control.touched || control.dirty));
  }

  esValido(campo: string): boolean {
    const control = this.formLogin.get(campo);
    return !!(control && control.valid && (control.touched || control.dirty));
  }

onLogin(): void {

  if (this.formLogin.invalid) {
    this.formLogin.markAllAsTouched();
    return;
  }

  const { correo, password } = this.formLogin.value;
  const respuesta = this.authService.login(correo, password);
  console.log('Respuesta Login:', respuesta);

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
  //   if (respuesta.ok) {
  //     this.router.navigate(['/']);   // ← redirige al home tras login exitoso
  //   } else {
  //     alert(respuesta.mensaje);      // ← "Correo o contraseña incorrectos"
  //   }
  // }
}