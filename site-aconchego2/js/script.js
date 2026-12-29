// Número do WhatsApp: 55 + DDD + número, só dígitos
const WHATSAPP = '5591988158834';

// Assunto da mensagem pronta em cada aba
const ASSUNTOS = {
  pousada: 'a Pousada e Restaurante',
  bar: 'o Bar e Restaurante',
  cardapio: 'o cardápio',
  historia: 'o Aconchego',
};

// Mostra a aba indicada no endereço (ex.: index.html#cardapio)
function mostrarAba() {
  const nome = location.hash.slice(1);
  const atual = ASSUNTOS.hasOwnProperty(nome) ? nome : 'pousada';

  document.querySelectorAll('.aba').forEach((aba) => {
    aba.hidden = aba.id !== `aba-${atual}`;
  });

  document.querySelectorAll('.abas a').forEach((link) => {
    if (link.hash === `#${atual}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  const mensagem = `Olá! Vim pelo site e quero saber sobre ${ASSUNTOS[atual]}.`;
  document.querySelectorAll('.whatsapp').forEach((botao) => {
    botao.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
  });
}

window.addEventListener('hashchange', () => {
  mostrarAba();
  window.scrollTo(0, 0);
});

mostrarAba();

document.querySelectorAll('[data-menu-dest]').forEach((botao) => {
  botao.addEventListener('click', () => {
    document.getElementById(botao.dataset.menuDest)?.scrollIntoView({ block: 'start' });
  });
});
