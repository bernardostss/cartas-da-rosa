// Array com palavras que vão alternar
const palavras = ["Orientações", "Revelações", "Clareza"];
const elemento = document.getElementById("rotativo");
let index = 0;

setInterval(() => {
  // Fade out
  elemento.style.opacity = 0;

  setTimeout(() => {
    // Muda a palavra
    index = (index + 1) % palavras.length;
    elemento.textContent = palavras[index];
    // Fade in
    elemento.style.opacity = 1;
  }, 500); // metade do tempo da transição
}, 2000); // muda a cada 5 segundos

