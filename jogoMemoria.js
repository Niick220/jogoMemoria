const cartas = [
  { nome: "HTML", texto: "<p>", tipo: "par" },
  { nome: "<p>", texto: "HTML", tipo: "par" },
  { nome: "CSS", texto: "color", tipo: "par" },
  { nome: "color", texto: "CSS", tipo: "par" },
  { nome: "JavaScript", texto: "function()", tipo: "par" },
  { nome: "function()", texto: "JavaScript", tipo: "par" },
  { nome: "HTML tag", texto: "<div>", tipo: "par" },
  { nome: "<div>", texto: "HTML tag", tipo: "par" },
];

function embaralhar(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

const tabuleiro = document.getElementById("tabuleiro");
const somCorreto = new Audio("Audios-sons/som-correto.mp3");
const somErro = new Audio("Audios-sons/som-erro.mp3");

let primeiraCarta = null;
let segundaCarta = null;
let bloqueado = false;
let acertos = 0;
let erros = 0;

function criarTabuleiro() {
  tabuleiro.innerHTML = "";
  const cartasMisturadas = embaralhar([...cartas, ...cartas]);
  cartasMisturadas.forEach((c) => {
    const carta = document.createElement("div");
    carta.classList.add("carta");
    carta.dataset.nome = c.nome;

    const frente = document.createElement("div");
    frente.classList.add("face", "frente");
    frente.textContent = "?";

    const verso = document.createElement("div");
    verso.classList.add("face", "verso");
    verso.textContent = c.nome;

    carta.appendChild(frente);
    carta.appendChild(verso);

    carta.addEventListener("click", virarCarta);
    tabuleiro.appendChild(carta);
  });
}

function virarCarta(e) {
  if (bloqueado) return;
  const carta = e.currentTarget;
  if (carta.classList.contains("virada") || carta.classList.contains("certa")) return;

  carta.classList.add("virada");

  if (!primeiraCarta) {
    primeiraCarta = carta;
  } else {
    segundaCarta = carta;
    verificarPar();
  }
}

function verificarPar() {
  bloqueado = true;
  const nome1 = primeiraCarta.dataset.nome;
  const nome2 = segundaCarta.dataset.nome;


  const ehPar = cartas.some(
    (c) => (c.nome === nome1 && c.texto === nome2) || (c.nome === nome2 && c.texto === nome1)
  );

  if (ehPar) {
    primeiraCarta.classList.add("certa");
    segundaCarta.classList.add("certa");
    somCorreto.play();
    acertos++;
    document.getElementById("acertos").textContent = acertos;
    resetarSelecao();
    verificarFim();
  } else {
    somErro.play();
    erros++;
    document.getElementById("erros").textContent = erros;
    primeiraCarta.classList.add("errada");
    segundaCarta.classList.add("errada");
    setTimeout(() => {
      primeiraCarta.classList.remove("virada", "errada");
      segundaCarta.classList.remove("virada", "errada");
      resetarSelecao();
    }, 1000);
  }
}

function resetarSelecao() {
  primeiraCarta = null;
  segundaCarta = null;
  bloqueado = false;
}

function verificarFim() {
  const todasCertas = document.querySelectorAll(".certa").length;
  if (todasCertas === document.querySelectorAll(".carta").length) {
    setTimeout(() => mostrarTelaFinal(), 500);
  }
}

function mostrarTelaFinal() {
  document.getElementById("tabuleiro").style.display = "none";
  document.querySelector(".placar").style.display = "none";
  const final = document.getElementById("final");
  final.style.display = "block";
  document.getElementById("final-acertos").textContent = acertos;
  document.getElementById("final-erros").textContent = erros;
}

function reiniciarJogo() {
  acertos = 0;
  erros = 0;
  document.getElementById("acertos").textContent = acertos;
  document.getElementById("erros").textContent = erros;
  document.getElementById("final").style.display = "none";
  document.querySelector(".placar").style.display = "flex";
  document.getElementById("tabuleiro").style.display = "grid";
  criarTabuleiro();
}

criarTabuleiro();
