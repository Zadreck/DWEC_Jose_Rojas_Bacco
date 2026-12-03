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

// Libros de la estanteria
let libros = [
  { titulo: "Luna", anio: 1901 },
  { titulo: "Isla", anio: 1955 },
  { titulo: "Zafiro", anio: 1948 },
  { titulo: "Arena", anio: 1980 },
  { titulo: "Umbral", anio: 1923 }
];

let listaLibros = document.getElementById("listaLibros");
let campoContrasena = document.getElementById("contrasena");
let botonComprobar = document.getElementById("comprobar");

// Mostramos los libros: map para crear el html y join para unirlo
listaLibros.innerHTML = libros.map(function (libro) {
  // desestructuracion del objeto libro
  let { titulo, anio } = libro;
  return "<li>" + titulo + " (" + anio + ")</li>";
}).join("");

// Calcula la contrasena correcta con los libros
function calcularSolucion() {
  // spread: copiamos el array para no cambiar el original
  let copia = [...libros];

  // filter: nos quedamos con los anteriores a 1950
  let antiguos = copia.filter(function (libro) {
    return libro.anio < 1950;
  });

  // sort: del mas antiguo al mas moderno
  antiguos.sort(function (a, b) {
    return a.anio - b.anio;
  });

  // map: primera letra de cada titulo
  let letras = antiguos.map(function (libro) {
    let { titulo } = libro;
    return titulo[0];
  });

  return letras.join("");
}

botonComprobar.addEventListener("click", function () {
  try {
    if (pistasEncontradas.size < totalPistas) {
      throw new Error("Aun te faltan pistas por encontrar");
    }
    let intento = campoContrasena.value.trim().toUpperCase();
    if (intento !== calcularSolucion().toUpperCase()) {
      throw new Error("Contrasena incorrecta");
    }
    localStorage.setItem("salaDesbloqueada", "3");
    alert("La puerta se abre. Pasas a la sala 3");
    window.location.href = "sala3.html";
  } catch (error) {
    mensaje.textContent = error.message;
  }
});