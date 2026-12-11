// Talko Plus tanıtım sitesi — bağımsız, bağımlılıksız etkileşimler
const themes = {
  blue:   ['#3b82f6', '#8b5cf6', '#2dd4bf'],
  purple: ['#8b5cf6', '#ec4899', '#818cf8'],
  teal:   ['#2dd4bf', '#3b82f6', '#a3e635'],
  rose:   ['#f472b6', '#8b5cf6', '#fbbf24'],
};

document.querySelectorAll('.swatch').forEach((btn) => {
  btn.addEventListener('click', () => {
    const [accent, accent2, teal] = themes[btn.dataset.theme] || themes.blue;
    const root = document.documentElement.style;
    root.setProperty('--accent', accent);
    root.setProperty('--accent2', accent2);
    root.setProperty('--teal', teal);
    document.querySelectorAll('.swatch').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  });
});

const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
