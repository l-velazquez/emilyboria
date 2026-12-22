const menu = document.querySelector('#nav-menu');
const toggle = document.querySelector('.nav-toggle');
const scrim = document.querySelector('.nav-scrim');
const mobile = window.matchMedia('(max-width: 960px)');
const spanish = document.documentElement.lang.startsWith('es');
const links = [...menu.querySelectorAll('a')];
// Contact opens its own page, so only links within the CV have a section.
const sectionLinks = links.filter(link => link.getAttribute('href').startsWith('#'));
const sections = sectionLinks.map(link => document.querySelector(link.hash));

document.querySelector('.print').addEventListener('click', () => window.print());

function setMenu(open) {
  menu.classList.toggle('open', open);
  scrim.classList.toggle('open', open);
  document.body.classList.toggle('nav-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open
    ? (spanish ? 'Cerrar menú' : 'Close menu')
    : (spanish ? 'Abrir menú' : 'Open menu'));
  if (open) links[0].focus();
}

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
scrim.addEventListener('click', () => setMenu(false));
mobile.addEventListener('change', () => setMenu(false));
menu.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target) && event.target !== toggle) setMenu(false);
});

const languageLink = document.querySelector('.nav-lang a');
let previousSection;

function highlightSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let active = -1;
  sections.forEach((section, index) => {
    if (atEnd || section.getBoundingClientRect().top <= 120) active = index;
  });
  if (active === previousSection) return;
  previousSection = active;
  languageLink.hash = sectionLinks[active]?.hash || '';
  sectionLinks.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
highlightSection();
