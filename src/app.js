import "bootstrap";
import "./style.css";
import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

console.log("Generador de Cartas Aleatorio");

const cartaPalos = ["♥", "♦", "♠", "♣"];
const valoresDeCarta = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

function signoRandom(lista) {
  const indice = Math.floor(Math.random() * lista.length);
  return lista[indice];
}

function generarCarta() {
  const firstIcon = document.querySelector("#first_Icon");
  const secondIcon = document.querySelector("#second_Icon");
  const number = document.querySelector("#number");

  const paloAletorio = signoRandom(cartaPalos);
  const valorAletorio = signoRandom(valoresDeCarta);

  firstIcon.textContent = paloAletorio;
  secondIcon.textContent = paloAletorio;
  number.textContent = valorAletorio;

  firstIcon.classList.remove("rojo");
  secondIcon.classList.remove("rojo");
  number.classList.remove("rojo");

  if (paloAletorio === "♥" || paloAletorio === "♦") {
    firstIcon.classList.add("rojo");
    secondIcon.classList.add("rojo");
    number.classList.add("rojo");
  }
}

function botonTimer() {
  generarCarta();
  const boton = document.querySelector("#botonNuevaCarta");
  if (boton) {
    boton.addEventListener("click", function () {
      generarCarta();
    });
  }
  window.intervaloCarta = setInterval(generarCarta, 10000);
}
window.onload = botonTimer;
