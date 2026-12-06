// Clase base de todos los mecanismos de la sala
class Mecanismo {
  // propiedad privada
  #activo = false;

  // propiedad estatica: cuenta los mecanismos creados
  static total = 0;

  constructor(nombre) {
    this.nombre = nombre;
    Mecanismo.total++;
  }

  // metodo privado
  #cambiarEstado(valor) {
    this.#activo = valor;
  }

  activar() {
    this.#cambiarEstado(true);
  }

  desactivar() {
    this.#cambiarEstado(false);
  }

  get activo() {
    return this.#activo;
  }

  // metodo estatico
  static cuantosHay() {
    return Mecanismo.total;
  }
}

window.Mecanismo = Mecanismo;