const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');
const menuLinks = document.querySelectorAll('.menu a');
const h1 = document.querySelector('nav h1');

menuToggle.addEventListener('click', function(e) {
  e.stopPropagation();
  menu.classList.toggle('show');
  h1.classList.toggle('hide-h1', menu.classList.contains('show'));
});

// Fecha o menu ao clicar em qualquer link
menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('show');
    h1.classList.remove('hide-h1');
  });
});

// Fecha o menu ao clicar fora dele
document.addEventListener('click', function(e) {
  if (menu.classList.contains('show')) {
    // Se o clique não foi no menu nem no botão
    if (!menu.contains(e.target) && !menuToggle.contains(e.target)) {
      menu.classList.remove('show');
      h1.classList.remove('hide-h1');
    }
  }
});