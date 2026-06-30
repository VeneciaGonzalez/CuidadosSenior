import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ValidacionService {

  constructor() { }

  // Valida texto vacío
  estaVacio(valor: string | null | undefined): boolean {
    return !valor || valor.trim() === "";
  }

  // Nombre solo letras y espacios
  esNombreValido(nombre: string): boolean {
    const patronNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    return patronNombre.test(nombre);
  }

  // Valida formato teléfono solo números, entre 8 y 15 dígitos
  esTelefonoValido(telefono: string): boolean {
    const patronTelefono = /^\d{8,15}$/;
    return patronTelefono.test(telefono);
  }

  // Valida formato correo 
  esCorreoValido(correo: string): boolean {
    const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return patronCorreo.test(correo);
  }

  // Calcula la edad de acuerdo a fecha de nacimiento
  calcularEdad(fechaNacimiento: string): number {
    const hoy = new Date();
    const cumpleanos = new Date(fechaNacimiento);
    let edad = hoy.getFullYear() - cumpleanos.getFullYear();
    const mes = hoy.getMonth() - cumpleanos.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < cumpleanos.getDate())) {
      edad--;
    }
    return edad;
  }

  // Valida contraseña segura
  validarPasswordSegura(password: string): boolean {
    const largoCorrecto = password.length >= 8 && password.length <= 16;
    const tieneMayuscula = /[A-Z]/.test(password);
    const tieneMinuscula = /[a-z]/.test(password);
    const tieneNumero = /\d/.test(password);
    const tieneEspecial = /[!@#$%&*]/.test(password);

    return largoCorrecto && tieneMayuscula && tieneMinuscula && tieneNumero && tieneEspecial;
  }
}
