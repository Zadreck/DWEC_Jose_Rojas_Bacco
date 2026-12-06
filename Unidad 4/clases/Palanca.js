// La palanca hereda de Mecanismo
class Palanca extends window.Mecanismo {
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

window.Palanca = Palanca;