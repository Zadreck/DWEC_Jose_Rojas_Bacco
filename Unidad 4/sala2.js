// Si la sala todavia esta cerrada, volvemos al inicio
let desbloqueada = Number(localStorage.getItem("salaDesbloqueada"));
if (desbloqueada < 2) {
  window.location.href = "index.html";
}

let mensaje = document.getElementById("mensaje");
let listaPistas = document.getElementById("listaPistas");
let botonesObjeto = document.querySelectorAll(".objeto");

// Map con todas las pistas (clave -> texto)
let pistas = new Map();
pistas.set("estanteria", "Solo importan los libros publicados antes de 1950.");
pistas.set("mesa", "Ordena esos libros del mas antiguo al mas moderno.");
pistas.set("chimenea", "La contrasena se forma con la primera letra de cada titulo.");

// Set con las pistas que ya ha encontrado el jugador (no se repiten)
let pistasEncontradas = new Set();

// Array.from convierte las claves del Map en un array para saber cuantas pistas hay
let totalPistas = Array.from(pistas.keys()).length;

function mostrarPistas() {
  listaPistas.innerHTML = "";
  // Array.from tambien convierte el Set en un array
  let claves = Array.from(pistasEncontradas);
  for (let clave of claves) {
    listaPistas.innerHTML += "<li>" + pistas.get(clave) + "</li>";
  }
}

for (let boton of botonesObjeto) {
  boton.addEventListener("click", function () {
    let clave = boton.dataset.pista;
    pistasEncontradas.add(clave);
    mensaje.textContent = "Has encontrado " + pistasEncontradas.size + " de " + totalPistas + " pistas";
    mostrarPistas();
  });
}