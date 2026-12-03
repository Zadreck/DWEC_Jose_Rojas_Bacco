import { Mecanismo } from "./Mecanismo.js";

// La palanca hereda de Mecanismo
export class Palanca extends Mecanismo {
  constructor(nombre) {
    super(nombre);
    this.posicion = 0;
  }

  // Cada vez que se mueve cambia de posicion (de 0 a 3)
  mover() {
    this.posicion++;
    if (this.posicion > 3) {
      this.posicion = 0;
    }
  }
}