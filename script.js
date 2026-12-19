const $ = id => document.getElementById(id);
const ir = id => $(id).scrollIntoView();

// Estrellas del cielo
for (let i = 0; i < 90; i++) {
  const estrella = document.createElement('i');
  const tamano = Math.random() * 3 + 1;
  estrella.style.cssText = `
    left: ${Math.random() * 100}%;
    top: ${Math.random() * 100}%;
    width: ${tamano}px;
    height: ${tamano}px;
    animation-delay: ${Math.random() * 3}s`;
  $('cielo').append(estrella);
}

// Juego de los 7 gatos: cada gato revela una razón
const razones = [
  'Lo amorosa que eres.',
  'Tu corazón caritativo.',
  'Lo capaz que eres.',
  'Tu fuerza berraca.',
  'Tu independencia.',
  'Todo lo que haces por tu familia.',
  'Que entiendes mi humor.'
];
const vistos = new Set();

razones.forEach((razon, i) => {
  const boton = document.createElement('button');
  boton.textContent = '🐱';
  boton.setAttribute('aria-label', 'Gato ' + (i + 1));
  boton.onclick = () => {
    boton.textContent = '😻';
    vistos.add(i);
    $('razon').textContent =
      razon + ' (' + vistos.size + '/7)' +
      (vistos.size === 7 ? ' ¡Los 7! Ya entendí por qué tantos gatos.' : '');
  };
  $('gatos').append(boton);
});

// Respuesta "sí": mensaje y lluvia de figuritas
function si() {
  $('r').textContent = '¡Desde hoy somos novios! Hazle captura y mándamela, mi chukinuni';
  const figuras = ['💖', '🌹', '🎀', '🦇', '⭐', '🍟'];
  for (let i = 0; i < 60; i++) {
    const f = document.createElement('span');
    f.className = 'cae';
    f.textContent = figuras[i % 6];
    f.style.left = Math.random() * 95 + 'vw';
    f.style.animationDelay = Math.random() * 2 + 's';
    document.body.append(f);
    setTimeout(() => f.remove(), 6500);
  }
}