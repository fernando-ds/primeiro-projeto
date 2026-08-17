const visor = document.getElementById('visor');
const botoes = document.querySelectorAll('.btn');

let numeroAtual = '0';
let numeroAnterior = null;
let operador = null;
let resetarVisor = false;

function atualizarVisor() {
  visor.value = numeroAtual;
}

function inserirNumero(valor) {
  if (numeroAtual === '0' || resetarVisor) {
    numeroAtual = valor;
    resetarVisor = false;
  } else {
    numeroAtual += valor;
  }
}

function inserirPonto() {
  if (resetarVisor) {
    numeroAtual = '0';
    resetarVisor = false;
  }
  if (!numeroAtual.includes(',')) {
    numeroAtual += ',';
  }
}

function definirOperador(novoOperador) {
  if (operador !== null && !resetarVisor) {
    calcular();
  }
  numeroAnterior = numeroAtual;
  operador = novoOperador;
  resetarVisor = true;
}

function calcular() {
  if (operador === null || numeroAnterior === null) return;

  const a = parseFloat(numeroAnterior.replace(',', '.'));
  const b = parseFloat(numeroAtual.replace(',', '.'));
  let resultado;

  switch (operador) {
    case '+':
      resultado = a + b;
      break;
    case '-':
      resultado = a - b;
      break;
    case '*':
      resultado = a * b;
      break;
    case '/':
      resultado = b === 0 ? 'Erro' : a / b;
      break;
    case '%':
      resultado = a % b;
      break;
    default:
      return;
  }

  numeroAtual = resultado === 'Erro'
    ? 'Erro'
    : resultado.toString().replace('.', ',');
  operador = null;
  numeroAnterior = null;
  resetarVisor = true;
}

function limpar() {
  numeroAtual = '0';
  numeroAnterior = null;
  operador = null;
  resetarVisor = false;
}

function apagar() {
  if (numeroAtual.length > 1) {
    numeroAtual = numeroAtual.slice(0, -1);
  } else {
    numeroAtual = '0';
  }
}

botoes.forEach(botao => {
  botao.addEventListener('click', () => {
    const acao = botao.dataset.acao;
    const valor = botao.dataset.valor;

    switch (acao) {
      case 'numero':
        inserirNumero(valor);
        break;
      case 'ponto':
        inserirPonto();
        break;
      case 'operador':
        definirOperador(valor);
        break;
      case 'igual':
        calcular();
        break;
      case 'limpar':
        limpar();
        break;
      case 'apagar':
        apagar();
        break;
    }

    atualizarVisor();
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') {
    inserirNumero(e.key);
  } else if (e.key === '.' || e.key === ',') {
    inserirPonto();
  } else if (['+', '-', '*', '/'].includes(e.key)) {
    definirOperador(e.key);
  } else if (e.key === 'Enter' || e.key === '=') {
    calcular();
  } else if (e.key === 'Backspace') {
    apagar();
  } else if (e.key === 'Escape') {
    limpar();
  } else {
    return;
  }

  atualizarVisor();
});
