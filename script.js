function verificarJuego1() {
  const respuestas = ["am", "are", "is"];
  let correctas = 0;
  for (let i = 1; i <= 3; i++) {
    const input = document.getElementById(`ans${i}`);
    const valor = input.value.trim().toLowerCase();
    if (valor === respuestas[i - 1]) {
      correctas++;
      input.style.borderColor = "green";
    } else {
      input.style.borderColor = "red";
    }
  }
  document.getElementById("resJuego1").textContent = `Respuestas correctas: ${correctas}/3`;
}
function verificarJuego2() {
  const sel1 = document.getElementById("sel1").value;
  const sel2 = document.getElementById("sel2").value;
  let puntos = 0;
  if (sel1 === "is") puntos++;
  if (sel2 === "are") puntos++;
  document.getElementById("resJuego2").textContent = `Respuestas correctas: ${puntos}/2`;
}
const draggables = document.querySelectorAll(".draggable");
const drops = document.querySelectorAll(".drop");
draggables.forEach(drag => {
  drag.addEventListener("dragstart", e => {
    e.dataTransfer.setData("text", e.target.textContent);
  });
});
drops.forEach(drop => {
  drop.addEventListener("dragover", e => e.preventDefault());
  drop.addEventListener("drop", e => {
    e.preventDefault();
    const texto = e.dataTransfer.getData("text");
    if (!drop.textContent.includes(texto)) {
      drop.textContent = drop.textContent.replace("___", texto);
    }
  });
});
function verificarJuego3() {
  let correctas = 0;
  drops.forEach(drop => {
    const palabra = drop.textContent.split(" ")[1];
    if (palabra === drop.dataset.correct) correctas++;
  });
  document.getElementById("resJuego3").textContent = `Respuestas correctas: ${correctas}/3`;
}