// ===== EFEITO 3D NA FOTO, SEGUINDO O MOUSE =====
const foto3d = document.getElementById('foto-3d');

if (foto3d) {
  document.addEventListener('mousemove', function (evento) {
    const larguraTela = window.innerWidth;
    const alturaTela = window.innerHeight;

    // Calcula a posição do mouse de -1 a 1 (centro da tela = 0)
    const posX = (evento.clientX / larguraTela - 0.5) * 2;
    const posY = (evento.clientY / alturaTela - 0.5) * 2;

    // Converte essa posição em graus de rotação (limite de 15 graus)
    const rotacaoY = posX * 15;
    const rotacaoX = posY * -15;

    foto3d.style.transform = `rotateY(${rotacaoY}deg) rotateX(${rotacaoX}deg)`;
  });
}
// ===== PARTÍCULAS NO FUNDO =====
const canvas = document.getElementById('canvas-particulas');
const ctx = canvas.getContext('2d');

let larguraCanvas, alturaCanvas;
let particulas = [];

function redimensionarCanvas() {
  larguraCanvas = canvas.width = window.innerWidth;
  alturaCanvas = canvas.height = window.innerHeight;
}

redimensionarCanvas();
window.addEventListener('resize', redimensionarCanvas);

// Cria as partículas iniciais
function criarParticulas() {
  const quantidade = 120;
  particulas = [];

  for (let i = 0; i < quantidade; i++) {
    particulas.push({
      x: Math.random() * larguraCanvas,
      y: Math.random() * alturaCanvas,
      raio: Math.random() * 1.8 + 0.5,
      velocidadeX: (Math.random() - 0.5) * 0.3,
      velocidadeY: (Math.random() - 0.5) * 0.3,
      opacidade: Math.random() * 0.5 + 0.2
    });
  }
}

function desenharParticulas() {
  ctx.clearRect(0, 0, larguraCanvas, alturaCanvas);

  particulas.forEach(function (p) {
    // Move a partícula
    p.x += p.velocidadeX;
    p.y += p.velocidadeY;

    // Se sair da tela, reaparece do outro lado
    if (p.x < 0) p.x = larguraCanvas;
    if (p.x > larguraCanvas) p.x = 0;
    if (p.y < 0) p.y = alturaCanvas;
    if (p.y > alturaCanvas) p.y = 0;

    // Desenha o ponto
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.raio, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0, 217, 255, ${p.opacidade})`;
    ctx.fill();
  });

  // Desenha linhas conectando partículas próximas
  for (let i = 0; i < particulas.length; i++) {
    for (let j = i + 1; j < particulas.length; j++) {
      const dx = particulas[i].x - particulas[j].x;
      const dy = particulas[i].y - particulas[j].y;
      const distancia = Math.sqrt(dx * dx + dy * dy);

      if (distancia < 120) {
        ctx.beginPath();
        ctx.moveTo(particulas[i].x, particulas[i].y);
        ctx.lineTo(particulas[j].x, particulas[j].y);
        ctx.strokeStyle = `rgba(0, 217, 255, ${0.15 * (1 - distancia / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(desenharParticulas);
}

criarParticulas();
desenharParticulas();
// ===== NAVBAR MUDA AO ROLAR A PÁGINA =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== MENU MOBILE (abrir/fechar) =====
const menuHamburguer = document.getElementById('menu-hamburguer');
const navbarLinks = document.getElementById('navbar-links');

menuHamburguer.addEventListener('click', function () {
  navbarLinks.classList.toggle('ativo');
  menuHamburguer.classList.toggle('ativo');
});

// Fecha o menu mobile ao clicar em um link
document.querySelectorAll('.link-menu').forEach(function (link) {
  link.addEventListener('click', function () {
    navbarLinks.classList.remove('ativo');
    menuHamburguer.classList.remove('ativo');
  });
});
// ===== TERMINAL COM EFEITO DE DIGITAÇÃO =====
const linhasTerminal = [
  { prompt: '$ whoami', resposta: 'luan_karlos_dev' },
  { prompt: '$ cat especialidade.txt', resposta: 'Full Stack Developer' },
  { prompt: '$ ls stack/', resposta: 'HTML • CSS • JavaScript • Firebase • Git' },
  { prompt: '$ status', resposta: 'Disponível para novos projetos ✓' }
];

const terminalCorpo = document.getElementById('terminal-corpo');
let linhaAtual = 0;

function digitarLinha() {
  if (linhaAtual >= linhasTerminal.length) {
    return;
  }

  const linha = linhasTerminal[linhaAtual];
  const divLinha = document.createElement('div');
  divLinha.classList.add('terminal-linha');
  terminalCorpo.appendChild(divLinha);

  let textoCompleto = linha.prompt;
  let indiceChar = 0;

  const intervaloDigitacao = setInterval(function () {
    divLinha.innerHTML = '<span class="terminal-prompt">' + textoCompleto.slice(0, indiceChar + 1) + '</span>';
    indiceChar++;

    if (indiceChar >= textoCompleto.length) {
      clearInterval(intervaloDigitacao);

      setTimeout(function () {
        const divResposta = document.createElement('div');
        divResposta.classList.add('terminal-linha');
        divResposta.textContent = linha.resposta;
        terminalCorpo.appendChild(divResposta);

        linhaAtual++;
        setTimeout(digitarLinha, 400);
      }, 300);
    }
  }, 40);
}

// Só começa a digitar quando o terminal entra na tela (evita rodar escondido)
const observadorTerminal = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      digitarLinha();
      observadorTerminal.disconnect();
    }
  });
}, { threshold: 0.3 });

if (terminalCorpo) {
  observadorTerminal.observe(terminalCorpo);
}
// ===== CONTADOR ANIMADO DAS ESTATÍSTICAS =====
function animarContador(elemento) {
  const alvo = Number(elemento.dataset.alvo);
  const duracao = 1500;
  const inicio = performance.now();

  function atualizar(tempoAtual) {
    const progresso = Math.min((tempoAtual - inicio) / duracao, 1);
    const valorAtual = Math.floor(progresso * alvo);
    elemento.textContent = valorAtual;

    if (progresso < 1) {
      requestAnimationFrame(atualizar);
    } else {
      elemento.textContent = alvo;
    }
  }

  requestAnimationFrame(atualizar);
}

const observadorEstatisticas = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      animarContador(entrada.target);
      observadorEstatisticas.unobserve(entrada.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.estatistica-numero').forEach(function (numero) {
  observadorEstatisticas.observe(numero);
});
// ===== ANIMAÇÃO DE ENTRADA DA TIMELINE =====
const observadorTimeline = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visivel');
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.timeline-conteudo').forEach(function (item) {
  observadorTimeline.observe(item);
});
// ===== CURSOR CUSTOMIZADO =====
const cursor = document.getElementById('cursor');
const cursorSeguidor = document.getElementById('cursor-seguidor');

let mouseX = 0, mouseY = 0;
let seguidorX = 0, seguidorY = 0;

document.addEventListener('mousemove', function (evento) {
  mouseX = evento.clientX;
  mouseY = evento.clientY;

  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

// Anima o círculo seguidor com um pequeno atraso (efeito suave)
function animarSeguidor() {
  seguidorX += (mouseX - seguidorX) * 0.15;
  seguidorY += (mouseY - seguidorY) * 0.15;

  cursorSeguidor.style.left = seguidorX + 'px';
  cursorSeguidor.style.top = seguidorY + 'px';

  requestAnimationFrame(animarSeguidor);
}

animarSeguidor();

// Aumenta o círculo ao passar sobre elementos clicáveis
const elementosInterativos = document.querySelectorAll('a, button, .stack-item, .projeto-card, .contato-card');

elementosInterativos.forEach(function (el) {
  el.addEventListener('mouseenter', function () {
    cursorSeguidor.classList.add('hover-ativo');
  });
  el.addEventListener('mouseleave', function () {
    cursorSeguidor.classList.remove('hover-ativo');
  });
});