// ===== VARIÁVEIS GLOBAIS =====
let paginaAtual = 0;
let respostas = [];
let pontos = [0, 0, 0, 0, 0];
let resultadoFinal = 0;
let qtdPlanetas = 0;
let segundos = 0;
let atualizaTimer;
let nome = "";

// ===== ELEMENTOS =====
const botaoPrincipal = document.querySelector(".botao-principal");
const enunciadoPrincipal = document.querySelector(".enunciado-principal");

// Inputs dinâmicos
const inputNome = document.createElement("input");
inputNome.type = "text";

const inputRange = document.getElementById("input-range");
const labelRange = document.getElementById("lenRange");

const inputNumber = document.createElement("input");
inputNumber.type = "number";

const inputRadioSim = document.getElementById("radio-sim");
const inputRadioNao = document.getElementById("radio-nao");

// Caixa para os rádios
const inputBox = document.createElement("div");
inputBox.classList.add("input-box");

// Divs para os rádios
const divRadio1 = document.createElement("div");
const divRadio2 = document.createElement("div");

// Labels
const labelRadioSim = document.querySelector('label[for="radio-sim"]');
const labelRadioNao = document.querySelector('label[for="radio-nao"]');

// ===== FUNÇÕES AUXILIARES =====
function adicionaZeroTempo(numero) {
  return numero < 10 ? `0${numero}` : numero;
}

function criaTimer() {
  // Apenas para manter o timer simples
  // Podemos exibir se quiser depois
}

// ===== FUNÇÃO DE CÁLCULO =====
function calculaResultado() {
  // Consumo de carne
  pontos[0] = Math.floor(respostas[0] / 20) * 5;

  // Alimentos não processados
  let i = Math.floor(respostas[1] / 20);
  pontos[1] = (5 - i) * 5;

  // Pessoas na casa
  if (respostas[2] <= 2) pontos[2] = 5;
  else if (respostas[2] <= 5) pontos[2] = 10;
  else pontos[2] = 20;

  // Energia elétrica
  pontos[3] = respostas[3] * 20;

  // Viagens de avião
  pontos[4] = Math.floor(respostas[4] / 20) * 5;

  resultadoFinal = pontos.reduce((a, b) => a + b, 0);
  qtdPlanetas = Math.floor(resultadoFinal / 20);
}

// ===== FUNÇÃO QUE CONTROLA AS PÁGINAS =====
function seletorPagina() {
  enunciadoPrincipal.innerHTML = ""; // Limpa o conteúdo

  if (paginaAtual === 0) {
    resultadoFinal = 0;
    enunciadoPrincipal.innerHTML = "Olá! Vamos calcular sua pegada ecológica?";
    botaoPrincipal.innerHTML = "Iniciar";

  } else if (paginaAtual === 1) {
    inputNome.value = "";
    inputNome.classList.add("input-text");
    inputNome.setAttribute("placeholder", "Digite o seu nome:");
    enunciadoPrincipal.appendChild(inputNome);
    botaoPrincipal.innerHTML = "Continuar";

  } else if (paginaAtual === 2) {
    enunciadoPrincipal.innerHTML = `${nome}, com que frequência você consome produtos de origem animal?`;
    inputRange.value = "50";
    labelRange.innerHTML = "50%";
    enunciadoPrincipal.appendChild(inputRange);
    enunciadoPrincipal.appendChild(labelRange);
    botaoPrincipal.innerHTML = "Continuar";

  } else if (paginaAtual === 3) {
    enunciadoPrincipal.innerHTML = `${nome}, dos alimentos que consome, qual a percentagem de comida não processada, não embalada ou cultivada localmente?`;
    inputRange.value = "50";
    labelRange.innerHTML = "50%";
    enunciadoPrincipal.appendChild(inputRange);
    enunciadoPrincipal.appendChild(labelRange);
    botaoPrincipal.innerHTML = "Continuar";

  } else if (paginaAtual === 4) {
    enunciadoPrincipal.innerHTML = `${nome}, quantas pessoas residem no teu agregado familiar?`;
    inputNumber.value = 1;
    inputNumber.classList.add("input-number");
    enunciadoPrincipal.appendChild(inputNumber);
    botaoPrincipal.innerHTML = "Continuar";

  } else if (paginaAtual === 5) {
    enunciadoPrincipal.innerHTML = `${nome}, você tem energia elétrica em casa?`;

    divRadio1.classList.add("radio");
    divRadio2.classList.add("radio");
    divRadio1.appendChild(inputRadioNao);
    divRadio1.appendChild(labelRadioNao);
    divRadio2.appendChild(inputRadioSim);
    divRadio2.appendChild(labelRadioSim);
    inputBox.appendChild(divRadio2); // Sim
    inputBox.appendChild(divRadio1); // Não
    enunciadoPrincipal.appendChild(inputBox);

    botaoPrincipal.innerHTML = "Continuar";

  } else if (paginaAtual === 6) {
    enunciadoPrincipal.innerHTML = `${nome}, com que frequência viaja de avião anualmente?`;
    inputRange.value = "50";
    labelRange.innerHTML = "50%";
    enunciadoPrincipal.appendChild(inputRange);
    enunciadoPrincipal.appendChild(labelRange);
    botaoPrincipal.innerHTML = "Continuar";

  } else if (paginaAtual === 7) {
    calculaResultado();

    enunciadoPrincipal.innerHTML = `<p class="descricao-resultado">Aqui está sua pegada ecológica${nome}!</p>`;

    const divResultado = document.createElement("div");
    divResultado.classList.add("resultado-div");

    // Lógica de imagens de acordo com quantidade de planetas
    if (qtdPlanetas === 1) {
      const imgPlaneta = document.createElement("img");
      imgPlaneta.src = "logo_planeta.png";
      imgPlaneta.classList.add("img-planeta");
      imgPlaneta.alt = "Planeta representando pegada";
      divResultado.appendChild(imgPlaneta);
    }
    else if (qtdPlanetas === 2) {
      const imgPlanetas = document.createElement("img");
      imgPlanetas.src = "logo_planetas.png";
      imgPlanetas.classList.add("img-planetas");
      imgPlanetas.alt = "Planetas representando pegada";
      divResultado.appendChild(imgPlanetas);
    }
    else if (qtdPlanetas >= 3) {
      const imgPlaneta = document.createElement("img");
      imgPlaneta.src = "logo_planeta.png";
      imgPlaneta.classList.add("img-planeta");
      imgPlaneta.alt = "Planeta representando pegada";

      const imgPlanetas = document.createElement("img");
      imgPlanetas.src = "logo_planetas.png";
      imgPlanetas.classList.add("img-planetas");
      imgPlanetas.alt = "Planetas representando pegada";

      divResultado.appendChild(imgPlaneta);
      divResultado.appendChild(imgPlanetas);
    }

    const textoResultado = document.createElement("p");
    textoResultado.classList.add("qtd-planetas");
    textoResultado.innerText = `${qtdPlanetas} ${qtdPlanetas === 1 ? "planeta" : "planetas"}`;
    divResultado.appendChild(textoResultado);

    enunciadoPrincipal.appendChild(divResultado);
    botaoPrincipal.innerHTML = "Refazer";
  }
}

// ===== EVENT LISTENERS =====

// Avança página e salva respostas
botaoPrincipal.addEventListener("click", function (evento) {
  evento.preventDefault();

  // Salva respostas
  if (paginaAtual === 1) nome = inputNome.value;
  if (paginaAtual === 2) respostas[0] = Number(inputRange.value);
  if (paginaAtual === 3) respostas[1] = Number(inputRange.value);
  if (paginaAtual === 4) respostas[2] = Number(inputNumber.value);
  if (paginaAtual === 5) respostas[3] = inputRadioSim.checked ? 1 : 0;
  if (paginaAtual === 6) respostas[4] = Number(inputRange.value);

  paginaAtual++;
  if (paginaAtual > 7) paginaAtual = 0; // Reinicia

  seletorPagina();
});

// Atualiza valor da barra em tempo real
inputRange.addEventListener("input", function () {
  labelRange.innerHTML = `${inputRange.value}%`;
});

// Atualiza nome quando digitado
inputNome.addEventListener("change", function () {
  nome = inputNome.value;
});

// Inicializa primeira tela
seletorPagina();
