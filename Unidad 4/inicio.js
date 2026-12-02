// Pagina de inicio
let boton = document.getElementById("empezar");

boton.addEventListener("click", function () {
  // Guardamos que la sala 1 esta abierta
  localStorage.setItem("salaDesbloqueada", "1");
  window.location.href = "sala1.html";
}); 