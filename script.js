/* ============================================
   ecoConsciência — Script Principal
   Módulos: menu, scroll, quiz, calculadora,
            curiosidades, animações fade-in
   ============================================ */

// ================================================
// 1. MENU RESPONSIVO (hambúrguer)
// ================================================

const hamburger = document.getElementById('hamburger');
const nav       = document.getElementById('nav');
const header    = document.getElementById('header');

// Alterna o menu ao clicar no botão hambúrguer
hamburger.addEventListener('click', function () {
  const estaAberto = nav.classList.toggle('aberto');
  hamburger.classList.toggle('aberto', estaAberto);
  hamburger.setAttribute('aria-label', estaAberto ? 'Fechar menu' : 'Abrir menu');
});

// Fecha o menu ao clicar em um link (mobile)
document.querySelectorAll('.nav-link').forEach(function (link) {
  link.addEventListener('click', function () {
    nav.classList.remove('aberto');
    hamburger.classList.remove('aberto');
  });
});

// Adiciona sombra ao header ao rolar a página
window.addEventListener('scroll', function () {
  header.classList.toggle('scrolled', window.scrollY > 20);
});


// ================================================
// 2. ANIMAÇÃO FADE-IN COM INTERSECTION OBSERVER
// ================================================

// Observa elementos com classe .fade-in e aplica .visivel quando entram na tela
const observador = new IntersectionObserver(
  function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visivel');
        observador.unobserve(entrada.target); // para de observar após animar
      }
    });
  },
  { threshold: 0.12 } // dispara quando 12% do elemento está visível
);

document.querySelectorAll('.fade-in').forEach(function (el) {
  observador.observe(el);
});


// ================================================
// 3. QUIZ DE SUSTENTABILIDADE
// ================================================

// Banco de perguntas com múltipla escolha
const perguntas = [
  {
    texto: 'Qual das ações abaixo economiza mais água no dia a dia?',
    opcoes: [
      'Lavar a calçada com mangueira',
      'Reduzir o tempo de banho para 5 minutos',
      'Deixar a torneira aberta ao lavar a louça',
      'Regar as plantas no horário de pico do sol'
    ],
    correta: 1,
    explicacao: '✅ Um banho de 5 min economiza até 90 litros em comparação com um banho de 15 min.'
  },
  {
    texto: 'O que é a compostagem?',
    opcoes: [
      'Queima de lixo orgânico ao ar livre',
      'Separação de plásticos para reciclagem',
      'Transformação de resíduos orgânicos em adubo natural',
      'Descarte de entulho em aterros sanitários'
    ],
    correta: 2,
    explicacao: '✅ A compostagem transforma cascas, borra de café e outros resíduos orgânicos em adubo rico, fechando o ciclo natural.'
  },
  {
    texto: 'Quanto tempo uma sacola plástica comum leva para se decompor no meio ambiente?',
    opcoes: [
      'Cerca de 10 anos',
      'Cerca de 50 anos',
      'Cerca de 100 anos',
      'Até 400 anos'
    ],
    correta: 3,
    explicacao: '✅ Sacolas plásticas convencionais podem levar até 400 anos para se decompor — e fragmentam-se em microplásticos nocivos.'
  },
  {
    texto: 'O que significa consumo consciente?',
    opcoes: [
      'Comprar sempre o produto mais barato',
      'Consumir o máximo possível para estimular a economia',
      'Refletir sobre necessidade, impacto e alternativas antes de consumir',
      'Evitar qualquer tipo de compra online'
    ],
    correta: 2,
    explicacao: '✅ Consumo consciente é avaliar se realmente precisamos do produto, seu impacto ambiental e se há alternativas mais sustentáveis.'
  },
  {
    texto: 'Qual percentual da água do planeta é doce e acessível ao consumo humano?',
    opcoes: [
      'Cerca de 25%',
      'Cerca de 10%',
      'Menos de 3%',
      'Cerca de 50%'
    ],
    correta: 2,
    explicacao: '✅ Apenas cerca de 3% da água é doce, e grande parte está congelada em geleiras. A disponível para consumo é ainda menor.'
  }
];

let perguntaAtual = 0;
let pontuacao = 0;

// Inicializa o quiz ao carregar a página
function iniciarQuiz() {
  perguntaAtual = 0;
  pontuacao = 0;
  mostrarPergunta();
}

// Renderiza a pergunta atual no elemento #quiz-box
function mostrarPergunta() {
  const box = document.getElementById('quiz-box');
  const p   = perguntas[perguntaAtual];

  // Monta o HTML da pergunta
  let html = `
    <p class="quiz-pergunta-num">Pergunta ${perguntaAtual + 1} de ${perguntas.length}</p>
    <p class="quiz-pergunta-texto">${p.texto}</p>
    <div class="quiz-opcoes">
  `;

  p.opcoes.forEach(function (opcao, idx) {
    html += `
      <button class="quiz-opcao" onclick="responder(${idx})">${opcao}</button>
    `;
  });

  html += `</div><div id="quiz-feedback"></div>`;
  box.innerHTML = html;
}

// Processa a resposta do usuário
function responder(indice) {
  const p       = perguntas[perguntaAtual];
  const opcoes  = document.querySelectorAll('.quiz-opcao');
  const feedback = document.getElementById('quiz-feedback');

  // Desabilita todos os botões após a escolha
  opcoes.forEach(function (btn) { btn.disabled = true; });

  // Marca a resposta certa e a errada (se escolhida errada)
  opcoes[p.correta].classList.add('correta');

  if (indice === p.correta) {
    pontuacao++;
    feedback.textContent = p.explicacao;
    feedback.className   = 'quiz-feedback ok';
  } else {
    opcoes[indice].classList.add('errada');
    feedback.textContent = '❌ Resposta incorreta. ' + p.explicacao;
    feedback.className   = 'quiz-feedback erro';
  }

  // Botão para avançar ou ver resultado
  const btnLabel = perguntaAtual < perguntas.length - 1 ? 'Próxima pergunta →' : 'Ver resultado 🌿';
  feedback.innerHTML += `<br><button class="btn-prox" onclick="avancar()">${btnLabel}</button>`;
}

// Avança para a próxima pergunta ou exibe o resultado final
function avancar() {
  perguntaAtual++;

  if (perguntaAtual < perguntas.length) {
    mostrarPergunta();
  } else {
    mostrarResultado();
  }
}

// Exibe o resultado final com mensagem personalizada
function mostrarResultado() {
  const box = document.getElementById('quiz-box');

  let emoji   = '';
  let titulo  = '';
  let mensagem = '';

  // Mensagem de acordo com a pontuação
  if (pontuacao === 5) {
    emoji   = '🏆';
    titulo  = 'Parabéns! Você é um guardião do planeta!';
    mensagem = 'Seu conhecimento sobre sustentabilidade é excelente. Continue inspirando as pessoas ao seu redor com suas escolhas conscientes!';
  } else if (pontuacao >= 3) {
    emoji   = '🌿';
    titulo  = 'Muito bem! Você está no caminho certo.';
    mensagem = 'Você tem uma boa base sobre meio ambiente. Continue aprendendo e colocando em prática no dia a dia!';
  } else {
    emoji   = '🌱';
    titulo  = 'Continue aprendendo! Todo começo é uma semente.';
    mensagem = 'Explore o site e descubra mais sobre como cuidar do planeta. Cada pequena atitude conta — e o conhecimento é o primeiro passo.';
  }

  box.innerHTML = `
    <div class="quiz-resultado">
      <p style="font-size:3rem">${emoji}</p>
      <h3>${titulo}</h3>
      <span class="pontos">${pontuacao}/${perguntas.length}</span>
      <p>${mensagem}</p>
      <button class="btn-reiniciar" onclick="iniciarQuiz()">🔄 Tentar novamente</button>
    </div>
  `;
}

// Inicia o quiz quando o DOM estiver pronto
iniciarQuiz();


// ================================================
// 4. MINI CALCULADORA ECOLÓGICA
// ================================================

document.getElementById('btn-calcular').addEventListener('click', function () {
  // Lê os valores dos campos
  const banho   = parseInt(document.getElementById('banho').value) || 0;
  const lixo    = document.getElementById('lixo').value;
  const sacola  = document.getElementById('sacola').value;
  const energia = document.getElementById('energia').value;
  const organico = document.getElementById('organico').value;

  // Validação simples: todos os campos devem estar preenchidos
  if (!banho || !lixo || !sacola || !energia || !organico) {
    alert('Por favor, preencha todos os campos antes de calcular.');
    return;
  }

  // Sistema de pontuação (0 a 10 pontos)
  let pontos = 0;

  // Banho: ≤5min = 3pts | ≤10min = 2pts | ≤15min = 1pt | >15min = 0
  if (banho <= 5)       pontos += 3;
  else if (banho <= 10) pontos += 2;
  else if (banho <= 15) pontos += 1;

  // Separação de lixo
  if (lixo === 'sim')      pontos += 2;
  else if (lixo === 'as-vezes') pontos += 1;

  // Sacola reutilizável
  if (sacola === 'sempre')   pontos += 2;
  else if (sacola === 'as-vezes') pontos += 1;

  // Energia
  if (energia === 'sempre')   pontos += 2;
  else if (energia === 'as-vezes') pontos += 1;

  // Produtos orgânicos/locais
  if (organico === 'sempre')   pontos += 1;

  // Define o perfil com base nos pontos (máx: 10)
  let nivel = '';
  let titulo = '';
  let texto  = '';

  if (pontos >= 8) {
    nivel  = '🌳';
    titulo = 'Perfil: Guardião da Natureza';
    texto  = 'Você adota excelentes práticas sustentáveis no cotidiano! Seu estilo de vida já faz uma diferença real. Compartilhe esses hábitos com amigos e família para ampliar o impacto.';
  } else if (pontos >= 5) {
    nivel  = '🌿';
    titulo = 'Perfil: Consciência Verde';
    texto  = 'Você já tem bons hábitos sustentáveis, mas ainda há espaço para crescer! Tente incorporar uma nova atitude por semana e observe como pequenas mudanças se acumulam.';
  } else if (pontos >= 2) {
    nivel  = '🌱';
    titulo = 'Perfil: Semente em Crescimento';
    texto  = 'Você está começando sua jornada sustentável. Cada passo conta! Que tal escolher um hábito desta página e colocar em prática ainda hoje?';
  } else {
    nivel  = '🪴';
    titulo = 'Perfil: Começo de Jornada';
    texto  = 'Ainda há muito a explorar sobre sustentabilidade. Mas a boa notícia: você está aqui, lendo e aprendendo. Isso já é um começo! Escolha uma dica desta página e experimente por uma semana.';
  }

  // Exibe o resultado
  const resultado = document.getElementById('calc-resultado');
  resultado.innerHTML = `
    <span class="nivel">${nivel}</span>
    <h4>${titulo}</h4>
    <p>${texto}</p>
    <p style="margin-top:10px;font-size:0.85rem;color:var(--texto-claro)">Pontuação: ${pontos}/10</p>
  `;
  resultado.classList.add('visivel');

  // Rola suavemente para o resultado
  resultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});


// ================================================
// 5. CURIOSIDADES DINÂMICAS
// ================================================

// Lista de curiosidades ambientais
const curiosidades = [
  {
    icone: '🌊',
    texto: 'Os oceanos absorvem cerca de 30% do CO₂ produzido pelos humanos, mas isso está acidificando as águas e ameaçando recifes de coral e toda a cadeia alimentar marinha.'
  },
  {
    icone: '🌳',
    texto: 'Uma única árvore adulta pode absorver até 22 quilos de CO₂ por ano e liberar oxigênio suficiente para duas pessoas respirarem. Plantar árvores é uma das ações mais simples e eficazes para o clima.'
  },
  {
    icone: '🐝',
    texto: 'Cerca de 75% das culturas alimentares do mundo dependem da polinização por insetos, especialmente as abelhas. O desaparecimento desses polinizadores ameaça diretamente a produção de alimentos.'
  },
  {
    icone: '🥩',
    texto: 'A produção de 1 kg de carne bovina gera em média 27 kg de gás CO₂ equivalente. Reduzir o consumo de carne é uma das mudanças dietéticas com maior impacto ambiental individual.'
  },
  {
    icone: '💧',
    texto: 'Para produzir 1 kg de algodão — equivalente a uma camiseta — são necessários até 10.000 litros de água. Isso reforça a importância de comprar roupas com consciência e durabilidade.'
  },
  {
    icone: '🌱',
    texto: 'O solo é o segundo maior reservatório de carbono do planeta, atrás apenas dos oceanos. Práticas agrícolas inadequadas liberam esse carbono para a atmosfera, agravando o aquecimento global.'
  },
  {
    icone: '🔋',
    texto: 'Uma pilha pode contaminar até 70 mil litros de água e 1 metro cúbico de solo. Descarte sempre pilhas e baterias em pontos de coleta especializados — nunca no lixo comum.'
  },
  {
    icone: '♻️',
    texto: 'Reciclar uma tonelada de papel salva 17 árvores, economiza 26.000 litros de água e reduz em até 60% a poluição do ar em comparação com a produção de papel virgem.'
  },
  {
    icone: '🌾',
    texto: 'A agricultura familiar é responsável por 70% dos alimentos que chegam à mesa dos brasileiros, ocupando apenas 23% da área agrícola total do país. Valorizar esse modelo é essencial para a soberania alimentar.'
  },
  {
    icone: '🏙️',
    texto: 'Cidades com mais áreas verdes têm temperaturas até 5°C menores do que regiões sem vegetação — fenômeno chamado de "ilha de calor urbano". Parques e arborização melhoram a saúde e a qualidade de vida urbana.'
  }
];

let curiosidadeAtual = 0;

// Referências aos elementos da seção de curiosidades
const curioTexto = document.getElementById('curio-texto');
const curioIcone = document.getElementById('curio-icon');
const curioNum   = document.getElementById('curio-num');
const curioTotal = document.getElementById('curio-total');

// Atualiza o total de curiosidades
curioTotal.textContent = curiosidades.length;

// Exibe a curiosidade no índice atual com animação de fade
function mostrarCuriosidade(indice) {
  // Fade out
  curioTexto.style.opacity = '0';
  curioIcone.style.transform = 'scale(0.8)';

  // Após o fade, atualiza o conteúdo
  setTimeout(function () {
    curioTexto.textContent = curiosidades[indice].texto;
    curioIcone.textContent = curiosidades[indice].icone;
    curioNum.textContent   = indice + 1;

    // Fade in
    curioTexto.style.opacity = '1';
    curioIcone.style.transform = 'scale(1)';
  }, 300);
}

// Botão "Próxima curiosidade"
document.getElementById('btn-curio').addEventListener('click', function () {
  curiosidadeAtual = (curiosidadeAtual + 1) % curiosidades.length;
  mostrarCuriosidade(curiosidadeAtual);
});

// Exibe a primeira curiosidade ao carregar
mostrarCuriosidade(curiosidadeAtual);


// ================================================
// 6. TROCA AUTOMÁTICA DE CURIOSIDADES (a cada 12s)
// ================================================

// Avança automaticamente para a próxima curiosidade
setInterval(function () {
  curiosidadeAtual = (curiosidadeAtual + 1) % curiosidades.length;
  mostrarCuriosidade(curiosidadeAtual);
}, 12000); // 12 segundos
