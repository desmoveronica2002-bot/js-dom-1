const lampadina = document.getElementById("lampadina");
const bottone = document.getElementById("btn");

let accesa = false;

bottone.addEventListener("click", function () {

  if (!accesa) {
    lampadina.src = "./img/yellow_lamp.png"; // .src per impostare un nuovo sorgente file
    bottone.textContent = "Spegni"; // .textContent per modificare il testo
    accesa = true; // rendo da false a true
  } else {
    lampadina.src = "./img/white_lamp.png";
    bottone.textContent = "Accendi";
    accesa = false; // rendo da true a false
  }

});