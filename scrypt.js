const elemento = document.querySelector("header");
let elementos = document.getElementsByClassName("historia-contenedor");
let primerDiv = document.querySelector("div");
let elementoClase = document.querySelector(".historia-contenedor");
let elementoId = document.querySelector("#platillos");
let todosLosDivs = document.querySelectorAll("div");
let todosLosElementosClase = document.querySelectorAll(".historia-contenedor");
let elementosPorNombre = document.getElementsByName("viewport");

document.addEventListener("DOMContentLoaded", function() {
  console.log("El DOM ha sido completamente cargado");

  let botonTexto = document.getElementById("cambiarTexto") || document.getElementById("cambiar-texto");
  let titulo = document.getElementById("titulo");
  if (botonTexto && titulo) {
    botonTexto.addEventListener("click", function() {
      titulo.textContent = "¡Texto cambiado!";
    });
  }

  let primeraCaja = document.querySelector(".caja");
  if (primeraCaja) {
    primeraCaja.style.backgroundColor = "lightgreen";
  }

  let botonColor = document.getElementById("cambiarColor");
  let cajas = document.getElementsByClassName("caja");
  if (botonColor) {
    botonColor.addEventListener("click", function() {
      for (let i = 0; i < cajas.length; i++) {
        cajas[i].style.backgroundColor = "lightcoral";
      }
    });
  }
});