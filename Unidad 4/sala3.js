// Si la sala todavia esta cerrada, volvemos al inicio
let desbloqueada = Number(localStorage.getItem("salaDesbloqueada"));
if (desbloqueada < 3) {
  window.location.href = "index.html";
}

// Importamos las clases de los modulos
import { Mecanismo } from "./clases/Mecanismo.js";
import { Palanca } from "./clases/Palanca.js";
import { Puerta } from "./clases/Puerta.js";

let mensaje = document.getElementById("mensaje");
let total = document.getElementById("total");
let botonAbrir = document.getElementById("abrir");
let botonReiniciar = document.getElementById("reiniciar");

// Creamos las palancas y la puerta (la combinacion correcta es 213)
let palancas = [new Palanca("roja"), new Palanca("verde"), new Palanca("azul")];
let puerta = new Puerta("Puerta de salida", "213");

total.textContent = "Mecanismos en la sala: " + Mecanismo.cuantosHay();

// Al pulsar una palanca se mueve y se actualiza el texto del boton
for (let palanca of palancas) {
  let boton = document.getElementById(palanca.nombre);
  boton.addEventListener("click", function () {
    palanca.mover();
    boton.textContent = palanca.nombre + ": " + palanca.posicion;
  });
}

botonAbrir.addEventListener("click", function () {
  try {
    // Juntamos las posiciones de las palancas en un texto, por ejemplo "213"
    let combinacion = palancas.map(function (palanca) {
      return palanca.posicion;
    }).join("");

    puerta.abrir(combinacion);

    localStorage.setItem("salaDesbloqueada", "4");
    alert("La puerta de salida se abre");
    window.location.href = "final.html";
  } catch (error) {
    mensaje.textContent = error.message;
  }
});

// Recargamos la pagina para poner las palancas a 0
botonReiniciar.addEventListener("click", function () {
  window.location.reload();
});