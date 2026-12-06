import { Mecanismo } from "./Mecanismo.js";

// La puerta tambien hereda de Mecanismo
export class Puerta extends Mecanismo {
  // la clave es privada para que no se pueda mirar desde fuera
  #clave;

  constructor(nombre, clave) {
    super(nombre);
    this.#clave = clave;
  }

  abrir(intento) {
    if (intento !== this.#clave) {
      throw new Error("La puerta no se abre: combinacion incorrecta");
    }
    this.activar();
  }
}