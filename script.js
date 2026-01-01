// SCROLL SUAVE
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document
      .querySelector(link.getAttribute('href'))
      ?.scrollIntoView({ behavior: 'smooth' });
  });
});

// CARROSSEL EM CARDS COM FUNDO VISÍVEL
let index = 0;
const cards = document.querySelectorAll('.card');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');

function updateCards() {
  cards.forEach(card => {
    card.classList.remove('active', 'next-card', 'prev-card');
  });

  const prevIndex = (index - 1 + cards.length) % cards.length;
  const nextIndex = (index + 1) % cards.length;

  cards[index].classList.add('active');
  cards[nextIndex].classList.add('next-card');
  cards[prevIndex].classList.add('prev-card');
}

next.addEventListener('click', () => {
  index = (index + 1) % cards.length;
  updateCards();
});

prev.addEventListener('click', () => {
  index = (index - 1 + cards.length) % cards.length;
  updateCards();
});

// troca automática
setInterval(() => {
  index = (index + 1) % cards.length;
  updateCards();
}, 4500);

// inicia
updateCards();
