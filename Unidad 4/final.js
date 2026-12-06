// Si la sala todavia esta cerrada, volvemos al inicio
let desbloqueada = Number(localStorage.getItem("salaDesbloqueada"));
if (desbloqueada < 4) {
  window.location.href = "index.html";
}

let boton = document.getElementById("otraVez");

boton.addEventListener("click", function () {
  // Volvemos a cerrar todas las salas
  localStorage.setItem("salaDesbloqueada", "0");
  window.location.href = "index.html";
});