const header = document.getElementById('siteHeader');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('mainNav');

function handleScroll() {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

function toggleMenu() {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
}

function closeMenu() {
  if (navLinks.classList.contains('open')) {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  }
}

window.addEventListener('scroll', handleScroll);
navToggle.addEventListener('click', toggleMenu);
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

handleScroll();
