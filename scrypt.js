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

  let banner = document.getElementById("banner");
  if (banner) {
    banner.classList.add("bg-warning");
  }

  let testimoniosVip = document.getElementsByClassName("testimonio-vip");
  for (let i = 0; i < testimoniosVip.length; i++) {
    testimoniosVip[i].classList.add("text-primary");
  }

  let parrafos = document.getElementsByTagName("p");
  for (let i = 0; i < parrafos.length; i++) {
    parrafos[i].classList.add("text-danger");
  }

  let primerCampoTexto = document.querySelector('input[type="text"]');
  if (primerCampoTexto) {
    primerCampoTexto.classList.add("bg-success");
  }

  let botones = document.querySelectorAll("button");
  for (let i = 0; i < botones.length; i++) {
    botones[i].classList.add("btn-danger");
  }

  let camposNombre = document.getElementsByName("nombre");
  for (let i = 0; i < camposNombre.length; i++) {
    camposNombre[i].classList.add("text-warning");
  }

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