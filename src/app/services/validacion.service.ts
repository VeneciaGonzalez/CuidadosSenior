import { Injectable } from '@angular/core';

/**
 * Servicio de validaciones reutilizables para los formularios reactivos
 * del proyecto (registro, login, etc.). Centraliza reglas de formato
 * y reglas de negocio simples (edad mínima, contraseña segura).
 */
@Injectable({
  providedIn: 'root'
})
export class ValidacionService {

  constructor() { }

  /**
   * Verifica si un valor de texto está vacío o solo contiene espacios.
   * @param valor Texto a evaluar. Acepta null o undefined.
   * @returns true si el valor está vacío.
   */
  estaVacio(valor: string | null | undefined): boolean {
    return !valor || valor.trim() === "";
  }

  /**
   * Valida que un nombre contenga únicamente letras (incluye tildes y ñ) y espacios.
   * @param nombre Texto a validar.
   */
  esNombreValido(nombre: string): boolean {
    const patronNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    return patronNombre.test(nombre);
  }

  /**
   * Valida que un teléfono contenga solo dígitos, entre 8 y 15 caracteres.
   * @param telefono Texto a validar.
   */
  esTelefonoValido(telefono: string): boolean {
    const patronTelefono = /^\d{8,15}$/;
    return patronTelefono.test(telefono);
  }

  /**
   * Valida que un correo tenga un formato básico válido (usuario@dominio.ext).
   * @param correo Texto a validar.
   */
  esCorreoValido(correo: string): boolean {
    const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return patronCorreo.test(correo);
  }

  /**
   * Calcula la edad actual de una persona a partir de su fecha de nacimiento.
   * Considera si el cumpleaños de este año ya ocurrió o no.
   * @param fechaNacimiento Fecha de nacimiento en formato string (ej. 'YYYY-MM-DD').
   * @returns Edad en años completos.
   */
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

  /**
   * Valida que una contraseña sea "segura": entre 8 y 16 caracteres,
   * con al menos una mayúscula, una minúscula, un número y un carácter especial (!@#$%&*).
   * @param password Contraseña a validar.
   */
  validarPasswordSegura(password: string): boolean {
    const largoCorrecto = password.length >= 8 && password.length <= 16;
    const tieneMayuscula = /[A-Z]/.test(password);
    const tieneMinuscula = /[a-z]/.test(password);
    const tieneNumero = /\d/.test(password);
    const tieneEspecial = /[!@#$%&*]/.test(password);

    return largoCorrecto && tieneMayuscula && tieneMinuscula && tieneNumero && tieneEspecial;
  }
}