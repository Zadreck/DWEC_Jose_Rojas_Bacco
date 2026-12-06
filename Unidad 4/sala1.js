// Si la sala todavia esta cerrada, volvemos al inicio
let desbloqueada = Number(localStorage.getItem("salaDesbloqueada"));
if (desbloqueada < 1) {
  window.location.href = "index.html";
}

// Objeto original del candado: tiene propiedades simples, una funcion y un objeto anidado
const candadoOriginal = {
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

// Funcion para clonar el objeto.
// structuredClone no copia funciones, asi que copio el objeto con el spread (...)
// y clono aparte el objeto anidado de las pistas.
function clonarCandado(original) {
  let copia = { ...original, pistas: structuredClone(original.pistas) };
  return copia;
}

// Trabajamos con una copia para no estropear el original
let candado = clonarCandado(candadoOriginal);

let mensaje = document.getElementById("mensaje");
let intentosTexto = document.getElementById("intentos");
let botonesObjeto = document.querySelectorAll(".objeto");
let campoCodigo = document.getElementById("codigo");
let botonProbar = document.getElementById("probar");

intentosTexto.textContent = "Intentos: " + candado.intentos;

// Al pulsar un objeto se muestra su pista
for (let boton of botonesObjeto) {
  boton.addEventListener("click", function () {
    let nombre = boton.dataset.pista;
    mensaje.textContent = candado.pistas[nombre];
  });
}

// Al probar el codigo controlamos los errores con try/catch
botonProbar.addEventListener("click", function () {
  try {
    candado.abrir(campoCodigo.value);
    // Si llega aqui es que no ha fallado
    localStorage.setItem("salaDesbloqueada", "2");
    alert("El candado se ha abierto. Pasas a la sala 2");
    window.location.href = "sala2.html";
  } catch (error) {
    mensaje.textContent = error.message;
    intentosTexto.textContent = "Intentos: " + candado.intentos;

    // Si no quedan intentos el candado se reinicia con una copia nueva del original
    if (candado.intentos <= 0) {
      candado = clonarCandado(candadoOriginal);
      intentosTexto.textContent = "Intentos: " + candado.intentos;
      mensaje.textContent = "Sin intentos. El candado se ha reiniciado.";
    }
  }
});