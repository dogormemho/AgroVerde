/**
 * AgroVerde — script.js
 * Quiz interativo, menu mobile, scroll suave e rodapé dinâmico.
 */

/* =========================================
   BANCO DE PERGUNTAS
   10 perguntas sobre sustentabilidade,
   agricultura e meio ambiente
   ========================================= */
const quizData = [
  {
    tema: "Uso da Água",
    pergunta: "Qual técnica de irrigação é considerada a mais eficiente em termos de economia de água na agricultura?",
    opcoes: [
      "Irrigação por inundação",
      "Irrigação por aspersão convencional",
      "Irrigação por gotejamento",
      "Irrigação por sulcos abertos"
    ],
    correta: 2,
    explicacao: "A irrigação por gotejamento leva água diretamente às raízes das plantas, reduzindo a evaporação e o escoamento. Pode economizar até 70% de água em comparação com métodos tradicionais, tornando-a a técnica mais eficiente para a agricultura sustentável."
  },
  {
    tema: "Conservação do Solo",
    pergunta: "O que é a prática do 'plantio direto' na agricultura?",
    opcoes: [
      "Plantar sementes a grandes profundidades para maior enraizamento",
      "Cultivar sem revolver o solo, mantendo a palha da colheita anterior",
      "Irrigar diretamente na semente antes do plantio",
      "Arar o solo diariamente para melhor aeração"
    ],
    correta: 1,
    explicacao: "O plantio direto consiste em semear sem revolver o solo, preservando a matéria orgânica, os microrganismos e a estrutura da terra. Reduz a erosão, a compactação e as emissões de CO₂, sendo uma das principais práticas da agricultura conservacionista."
  },
  {
    tema: "Biodiversidade",
    pergunta: "Qual é o papel dos polinizadores, como as abelhas, na produção de alimentos?",
    opcoes: [
      "Apenas produzem mel, sem influência direta na agricultura",
      "São responsáveis pela polinização de aproximadamente 75% das plantas que produzem alimentos",
      "Prejudicam as plantações por consumirem o néctar das flores",
      "Sua função se limita à polinização de plantas ornamentais"
    ],
    correta: 1,
    explicacao: "Cerca de 75% das espécies de plantas que produzem alimentos dependem da polinização por animais, especialmente abelhas. Sem polinizadores, a produção de frutas, legumes, oleaginosas e muitas outras culturas seria drasticamente reduzida, ameaçando a segurança alimentar mundial."
  },
  {
    tema: "Reciclagem",
    pergunta: "O que é compostagem e qual é seu principal benefício agrícola?",
    opcoes: [
      "Técnica de armazenamento de grãos em temperatura controlada",
      "Processo de decomposição de resíduos orgânicos que gera adubo natural",
      "Método de irrigação com águas residuais tratadas",
      "Sistema de coleta e reciclagem de embalagens plásticas"
    ],
    correta: 1,
    explicacao: "A compostagem é o processo de decomposição controlada de matéria orgânica (restos de alimentos, folhas, estrume) por microrganismos. O composto produzido é um adubo natural rico em nutrientes que melhora a estrutura do solo, reduz a necessidade de fertilizantes químicos e diminui resíduos nos aterros."
  },
  {
    tema: "Energia Limpa",
    pergunta: "Como os biodigestores contribuem para a sustentabilidade nas propriedades rurais?",
    opcoes: [
      "Purificam a água utilizada na irrigação das lavouras",
      "Transformam resíduos orgânicos em biogás e biofertilizante",
      "Convertem energia solar em eletricidade para uso doméstico",
      "Filtram agrotóxicos do solo contaminado"
    ],
    correta: 1,
    explicacao: "Biodigestores transformam resíduos orgânicos (esterco animal, restos de culturas) em biogás — utilizado para gerar energia ou aquecimento — e em biofertilizante líquido, rico em nutrientes. Essa tecnologia fecha o ciclo de resíduos, reduz odores, diminui emissões de metano e gera renda extra para o produtor rural."
  },
  {
    tema: "Agricultura Familiar",
    pergunta: "Qual é a importância da agricultura familiar para a alimentação da população brasileira?",
    opcoes: [
      "Responde por menos de 10% dos alimentos consumidos no Brasil",
      "Produz apenas culturas de exportação como soja e milho",
      "É responsável por mais de 70% dos alimentos que chegam à mesa dos brasileiros",
      "Sua contribuição é insignificante diante do agronegócio de larga escala"
    ],
    correta: 2,
    explicacao: "A agricultura familiar é o pilar da segurança alimentar no Brasil. Segundo dados do IBGE, ela responde por mais de 70% dos alimentos consumidos internamente, incluindo feijão, arroz, mandioca, hortaliças e frutas. Além disso, ocupa cerca de 77% dos estabelecimentos rurais e gera a maior parte dos empregos no campo."
  },
  {
    tema: "Sustentabilidade",
    pergunta: "O que representa o conceito de 'desenvolvimento sustentável' na agricultura?",
    opcoes: [
      "Maximizar a produção a qualquer custo para atender à demanda crescente",
      "Produzir alimentos atendendo às necessidades atuais sem comprometer as gerações futuras",
      "Utilizar exclusivamente tecnologias modernas, eliminando práticas tradicionais",
      "Expandir as fronteiras agrícolas para áreas de preservação permanente"
    ],
    correta: 1,
    explicacao: "O desenvolvimento sustentável, definido pela ONU, busca atender as necessidades do presente sem comprometer a capacidade das gerações futuras de atenderem às suas próprias necessidades. Na agricultura, isso significa produzir alimentos com eficiência, respeitando o meio ambiente, os trabalhadores e a viabilidade econômica no longo prazo."
  },
  {
    tema: "Produção de Alimentos",
    pergunta: "Qual prática agrícola ajuda a manter a fertilidade natural do solo alternando diferentes culturas ao longo das estações?",
    opcoes: [
      "Monocultura intensiva",
      "Queima da palha após a colheita",
      "Rotação de culturas",
      "Uso contínuo de adubação química sintética"
    ],
    correta: 2,
    explicacao: "A rotação de culturas consiste em alternar diferentes tipos de plantas numa mesma área ao longo do tempo. Essa prática quebra ciclos de pragas e doenças, equilibra os nutrientes do solo (leguminosas fixam nitrogênio, por exemplo), reduz a dependência de agrotóxicos e fertilizantes e melhora a saúde e a produtividade do solo a longo prazo."
  },
  {
    tema: "Meio Ambiente",
    pergunta: "O desmatamento para expansão agrícola causa qual efeito direto sobre o clima?",
    opcoes: [
      "Aumenta as chuvas locais por aumentar a superfície exposta ao sol",
      "Libera grandes quantidades de CO₂ armazenado nas árvores, contribuindo para o aquecimento global",
      "Não tem relação significativa com as mudanças climáticas",
      "Refresca o clima local ao reduzir a sombra das florestas"
    ],
    correta: 1,
    explicacao: "As florestas atuam como enormes reservatórios de carbono. Quando árvores são derrubadas e queimadas para abrir novas áreas agrícolas, o CO₂ nelas armazenado é liberado na atmosfera, intensificando o efeito estufa. Além disso, o desmatamento reduz a evapotranspiração, altera o ciclo das chuvas e destrói habitats de inúmeras espécies."
  },
  {
    tema: "Energia Limpa",
    pergunta: "Qual dos seguintes é um exemplo de energia renovável cada vez mais utilizada no setor agrícola brasileiro?",
    opcoes: [
      "Carvão mineral extraído de minas subterrâneas",
      "Energia nuclear proveniente de usinas atômicas",
      "Energia solar fotovoltaica captada por painéis no campo",
      "Óleo combustível derivado do petróleo"
    ],
    correta: 2,
    explicacao: "A energia solar fotovoltaica cresce rapidamente no agronegócio brasileiro. Painéis solares instalados em propriedades rurais geram eletricidade para bombas de irrigação, secadores de grãos, resfriamento de leite e uso doméstico. O Brasil, com alta incidência solar, tem enorme potencial para essa fonte limpa, que reduz custos e a dependência de combustíveis fósseis."
  }
];

/* =========================================
   VARIÁVEIS DE CONTROLE DO QUIZ
   ========================================= */
let currentQuestion = 0;
let score = 0;
let answered = false;

/* =========================================
   ELEMENTOS DO DOM
   ========================================= */
const quizStart    = document.getElementById('quizStart');
const quizArea     = document.getElementById('quizArea');
const quizResult   = document.getElementById('quizResult');
const startQuizBtn = document.getElementById('startQuizBtn');
const retryBtn     = document.getElementById('retryBtn');
const nextBtn      = document.getElementById('nextBtn');

const questionText    = document.getElementById('questionText');
const questionBadge   = document.getElementById('questionBadge');
const questionTheme   = document.getElementById('questionTheme');
const questionCounter = document.getElementById('questionCounter');
const scoreCounter    = document.getElementById('scoreCounter');
const optionsGrid     = document.getElementById('optionsGrid');
const feedback        = document.getElementById('feedback');
const feedbackIcon    = document.getElementById('feedbackIcon');
const feedbackStatus  = document.getElementById('feedbackStatus');
const feedbackExplain = document.getElementById('feedbackExplain');
const progressBar     = document.getElementById('progressBar');
const progressBarWrap = document.getElementById('progressBarWrap');

const resultIcon    = document.getElementById('resultIcon');
const resultTitle   = document.getElementById('resultTitle');
const resultScore   = document.getElementById('resultScore');
const resultPercent = document.getElementById('resultPercent');
const resultFill    = document.getElementById('resultFill');
const resultMessage = document.getElementById('resultMessage');

/* =========================================
   INICIAR QUIZ
   ========================================= */
startQuizBtn.addEventListener('click', () => {
  quizStart.hidden = true;
  quizArea.hidden = false;
  loadQuestion();
});

/* =========================================
   CARREGAR PERGUNTA
   ========================================= */
function loadQuestion() {
  answered = false;
  nextBtn.hidden = true;
  feedback.hidden = true;
  feedback.className = 'feedback';

  const q = quizData[currentQuestion];

  // Atualizar badge e tema
  questionBadge.textContent = currentQuestion + 1;
  questionTheme.textContent = q.tema;
  questionText.textContent = q.pergunta;

  // Atualizar contador
  questionCounter.textContent = `Pergunta ${currentQuestion + 1} de ${quizData.length}`;
  updateScoreDisplay();

  // Atualizar barra de progresso
  const pct = (currentQuestion / quizData.length) * 100;
  progressBar.style.width = pct + '%';
  progressBarWrap.setAttribute('aria-valuenow', currentQuestion);

  // Gerar opções
  optionsGrid.innerHTML = '';
  const letras = ['A', 'B', 'C', 'D'];

  q.opcoes.forEach((opcao, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', 'false');
    btn.innerHTML = `
      <span class="option-letter">${letras[idx]}</span>
      <span class="option-text">${opcao}</span>
    `;
    btn.addEventListener('click', () => selectAnswer(idx, btn));
    optionsGrid.appendChild(btn);
  });

  // Animar entrada do card
  const card = document.getElementById('questionCard');
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  requestAnimationFrame(() => {
    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    card.style.opacity = '1';
    card.style.transform = 'translateY(0)';
  });
}

/* =========================================
   SELECIONAR RESPOSTA
   ========================================= */
function selectAnswer(selectedIdx, clickedBtn) {
  if (answered) return;
  answered = true;

  const q = quizData[currentQuestion];
  const isCorrect = selectedIdx === q.correta;

  // Desabilitar todos os botões
  const allBtns = optionsGrid.querySelectorAll('.option-btn');
  allBtns.forEach((btn, idx) => {
    btn.disabled = true;
    btn.setAttribute('aria-checked', idx === selectedIdx ? 'true' : 'false');
    if (idx === q.correta) {
      btn.classList.add('correct');
    }
  });

  // Marcar errado se necessário
  if (!isCorrect) {
    clickedBtn.classList.add('wrong');
    clickedBtn.classList.remove('correct');
  }

  // Mostrar feedback
  if (isCorrect) {
    score++;
    feedbackIcon.textContent = '✅';
    feedbackStatus.textContent = 'Resposta correta!';
    feedbackStatus.style.color = '#2E7D32';
    feedback.classList.add('feedback--correct');
  } else {
    feedbackIcon.textContent = '❌';
    feedbackStatus.textContent = 'Resposta incorreta.';
    feedbackStatus.style.color = '#C62828';
    feedback.classList.add('feedback--wrong');
  }

  feedbackExplain.textContent = q.explicacao;
  feedback.hidden = false;
  nextBtn.hidden = false;

  updateScoreDisplay();
  scrollFeedbackIntoView();
}

/* =========================================
   PRÓXIMA PERGUNTA
   ========================================= */
nextBtn.addEventListener('click', () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
    // Rolar para o topo do quiz
    document.getElementById('quiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    showResult();
  }
});

/* =========================================
   MOSTRAR RESULTADO
   ========================================= */
function showResult() {
  quizArea.hidden = true;
  quizResult.hidden = false;
  quizResult.removeAttribute('hidden');

  const pct = Math.round((score / quizData.length) * 100);

  // Ícone e título por faixa
  let icon, titulo, mensagem;
  if (score <= 4) {
    icon    = '🌱';
    titulo  = 'Continue Aprendendo!';
    mensagem = 'Você pode aprender ainda mais sobre sustentabilidade e agricultura. Explore as seções do site e tente novamente — cada leitura te deixará mais preparado!';
  } else if (score <= 7) {
    icon    = '🌿';
    titulo  = 'Bom Trabalho!';
    mensagem = 'Bom trabalho! Você possui um bom conhecimento sobre o tema. Com um pouco mais de estudo, você chegará ao nível máximo. Continue aprendendo!';
  } else {
    icon    = '🏆';
    titulo  = 'Excelente!';
    mensagem = 'Excelente! Você demonstra grande conhecimento sobre sustentabilidade e agricultura. Parabéns por seu compromisso com um futuro mais verde!';
  }

  resultIcon.textContent = icon;
  resultTitle.textContent = titulo;
  resultScore.textContent = score;
  resultPercent.textContent = pct + '%';
  resultMessage.textContent = mensagem;

  // Animar barra de porcentagem
  setTimeout(() => {
    resultFill.style.width = pct + '%';
  }, 100);

  // Barra de progresso final: 100%
  progressBar.style.width = '100%';
  progressBarWrap.setAttribute('aria-valuenow', quizData.length);

  document.getElementById('quiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* =========================================
   REFAZER QUIZ
   ========================================= */
retryBtn.addEventListener('click', () => {
  currentQuestion = 0;
  score = 0;
  answered = false;

  quizResult.hidden = true;
  quizArea.hidden = false;

  progressBar.style.width = '0%';
  resultFill.style.width = '0%';

  loadQuestion();
  document.getElementById('quiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

/* =========================================
   HELPERS
   ========================================= */
function updateScoreDisplay() {
  scoreCounter.textContent = `✅ ${score} acerto${score !== 1 ? 's' : ''}`;
}

function scrollFeedbackIntoView() {
  setTimeout(() => {
    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 150);
}

/* =========================================
   MENU MOBILE
   ========================================= */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('active');
  hamburger.setAttribute('aria-expanded', isOpen);
  mobileMenu.setAttribute('aria-hidden', !isOpen);
  mobileMenu.classList.toggle('open', isOpen);
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileMenu.classList.remove('open');
  });
});

// Fechar menu ao clicar fora
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileMenu.classList.remove('open');
  }
});

/* =========================================
   ANO DINÂMICO NO RODAPÉ
   ========================================= */
document.getElementById('footerYear').textContent = new Date().getFullYear();

/* =========================================
   SCROLL SUAVE PARA LINKS INTERNOS
   ========================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (!target) return;

    e.preventDefault();
    const headerOffset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 68;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* =========================================
   ANIMAÇÃO AO SCROLLAR (Intersection Observer)
   ========================================= */
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Aplicar animação inicial nos cards
document.querySelectorAll('.card').forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(28px)';
  card.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
  observer.observe(card);
});
