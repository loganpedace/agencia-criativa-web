// Comando que muda a cor quando o usuário vai utilizar o nav do HTML
const links = document.querySelectorAll('.nav__link');

// Adiciona um evento de clique em cada link
links.forEach(link => {
    link.addEventListener('click', () => {
        links.forEach(l => l.classList.remove('nav__link--active'));
        link.classList.add('nav__link--active');
    });
});