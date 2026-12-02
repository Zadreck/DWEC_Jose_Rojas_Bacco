// Si la sala todavia esta cerrada, volvemos al inicio
let desbloqueada = Number(localStorage.getItem("salaDesbloqueada"));
if (desbloqueada < 1) {
  window.location.href = "index.html";
}

// Objeto del candado: tiene propiedades simples, una funcion y un objeto anidado
let candado = {
  nombre: "Candado del laboratorio",
  cerrado: true,
  intentos: 3,
  codigo: "375",
  // objeto anidado con las pistas
  pistas: {
    libro: "En el libro pone: el primer numero es el 3.",
    cuadro: "El cuadro tiene 7 pajaros dibujados: el segundo numero es el 7.",
    reloj: "El reloj marca las 5: el tercer numero es el 5."
  },
  // propiedad con una funcion
  abrir: function (intento) {
    if (this.intentos <= 0) {
      throw new Error("Te has quedado sin intentos");
    }
    if (intento !== this.codigo) {
      this.intentos--;
      throw new Error("Codigo incorrecto");
    }
    this.cerrado = false;
  }
};

let mensaje = document.getElementById("mensaje");
let intentosTexto = document.getElementById("intentos");
let botonesObjeto = document.querySelectorAll(".objeto");

intentosTexto.textContent = "Intentos: " + candado.intentos;

// Al pulsar un objeto se muestra su pista
for (let boton of botonesObjeto) {
  boton.addEventListener("click", function () {
    let nombre = boton.dataset.pista;
    mensaje.textContent = candado.pistas[nombre];
  });
}