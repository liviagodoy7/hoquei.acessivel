// ===== MENU RESPONSIVO E ACESSÍVEL =====
const botaoMenu = document.querySelector('.botao-menu');
const menuPrincipal = document.getElementById('menu-principal');

botaoMenu.addEventListener('click', () => {
  const aberto = botaoMenu.getAttribute('aria-expanded') === 'true';
  botaoMenu.setAttribute('aria-expanded', !aberto);
  menuPrincipal.classList.toggle('menu-aberto');
});

// Fecha o menu ao pressionar ESC
botaoMenu.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    menuPrincipal.classList.remove('menu-aberto');
    botaoMenu.setAttribute('aria-expanded', 'false');
    botaoMenu.focus();
  }
});

// ===== EXPANDIR / RECOLHER CONTEÚDO =====
const botaoExpansao = document.getElementById('botao-expansao');
const conteudoExpansao = document.getElementById('conteudo-expansao');

botaoExpansao.addEventListener('click', () => {
  const expandido = botaoExpansao.getAttribute('aria-expanded') === 'true';
  botaoExpansao.setAttribute('aria-expanded', !expandido);
  conteudoExpansao.hidden = expandido;
  conteudoExpansao.classList.toggle('entrada-suave');
  if (!expandido) conteudoExpansao.focus();
});

// ===== CONTROLES DE ACESSIBILIDADE =====
const btnAumentar = document.getElementById('aumentar-fonte');
const btnDiminuir = document.getElementById('diminuir-fonte');
const btnContraste = document.getElementById('alto-contraste');
const btnLeitura = document.getElementById('leitor-tela');

let tamanhoFonte = 100;

btnAumentar.addEventListener('click', () => {
  tamanhoFonte = Math.min(tamanhoFonte + 10, 160);
  document.body.style.fontSize = `${tamanhoFonte}%`;
});

btnDiminuir.addEventListener('click', () => {
  tamanhoFonte = Math.max(tamanhoFonte - 10, 80);
  document.body.style.fontSize = `${tamanhoFonte}%`;
});

btnContraste.addEventListener('click', () => {
  document.body.classList.toggle('modo-alto-contraste');
});

btnLeitura.addEventListener('click', () => {
  document.body.classList.toggle('modo-leitura');
});

// ===== FOCUS VISÍVEL (TAB) =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    document.body.classList.add('usando-teclado');
  }
});
document.addEventListener('mousedown', () => {
  document.body.classList.remove('usando-teclado');
});
const abas = document.querySelectorAll(".aba-regra");
const conteudos = document.querySelectorAll(".conteudo-aba");

abas.forEach((aba) => {
  aba.addEventListener("click", () => {
    const id = aba.getAttribute("aria-controls");

    abas.forEach((a) => {
      a.classList.remove("ativa");
      a.setAttribute("aria-selected", "false");
    });
    conteudos.forEach((c) => {
      c.hidden = true;
      c.classList.remove("ativo");
    });

    aba.classList.add("ativa");
    aba.setAttribute("aria-selected", "true");
    document.getElementById(id).hidden = false;
    document.getElementById(id).classList.add("ativo");
  });
});