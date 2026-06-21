const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');

menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const modal = document.querySelector('.certificate-modal');
document.querySelector('[data-certificate]').addEventListener('click', () => {
  modal.showModal();
  document.body.classList.add('modal-open');
});

const closeModal = () => {
  modal.close();
  document.body.classList.remove('modal-open');
};

document.querySelector('[data-close]').addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});
modal.addEventListener('cancel', () => document.body.classList.remove('modal-open'));

const revealItems = document.querySelectorAll('.section h2, .section-tag, .about-text, .stats, .timeline article, .skill-card, .personal-grid, .contact h2, .email');
revealItems.forEach((item) => item.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => observer.observe(item));
