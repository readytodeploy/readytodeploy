const stripe = {
  course: 'https://buy.stripe.com/test_bJebJ17dXgEAal9dHue3e00',
};

const courses = [
  {title: 'Tu primer deploy', category: 'CLOUD', thumbnail: 'assets/curso-cloud.webp', description: 'Publica una página y verifica que cargue correctamente.', available: true},
  {title: 'Diseña tu primera API', category: 'SOFTWARE', thumbnail: 'assets/curso-api.webp', description: 'Define un endpoint, su respuesta y sus casos de error.'},
  {title: 'Automatiza un proceso con IA', category: 'IA APLICADA', thumbnail: 'assets/curso-ai.webp', description: 'Convierte una tarea repetitiva en un flujo medible.'},
];

const courseGrid = document.querySelector('#course-grid');
const template = document.querySelector('#course-card');
for (const course of courses) {
  const card = template.content.cloneNode(true);
  card.querySelector('.course-thumbnail').src = course.thumbnail;
  card.querySelector('.course-category').textContent = course.category;
  card.querySelector('.card-meta').textContent = course.available ? 'Acceso por 12 meses' : 'En preparación';
  card.querySelector('h3').textContent = course.title;
  card.querySelector('.card-description').textContent = course.description;
  card.querySelector('.card-price').textContent = course.available ? 'US$10' : 'US$10 · Precio previsto';
  if (course.available) {
    const buy = document.createElement('a');
    buy.href = stripe.course;
    buy.className = 'action';
    buy.textContent = 'Probar compra';
    buy.setAttribute('aria-label', 'Probar compra de Tu primer deploy en Stripe');
    card.querySelector('.card-actions').append(buy);
  }
  courseGrid.append(card);
}

const video = document.querySelector('#preview-player');
const play = document.querySelector('.video-play');
const videoStatus = document.querySelector('#lesson-status');
function showVideoStatus(message) {
  videoStatus.textContent = message;
  videoStatus.hidden = false;
}

play.addEventListener('click', async () => {
  try {
    await video.play();
    video.controls = true;
    play.hidden = true;
    video.focus({preventScroll: true});
  } catch {
    showVideoStatus('El video no se pudo reproducir. Puedes leer la clase debajo.');
  }
});
video.querySelector('source').addEventListener('error', () => {
  showVideoStatus('El video no se pudo cargar. Puedes leer la clase debajo.');
});

const checklist = document.querySelector('#descargas');
const items = [...checklist.querySelectorAll('input[type="checkbox"]')];
const storageKey = 'rtd-deploy-checklist-v1';
const checklistStatus = document.querySelector('#checklist-status');
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) {
    for (const item of items) item.checked = saved.includes(item.value);
  }
} catch {}

function updateChecklist() {
  const completed = items.filter(item => item.checked).length;
  document.querySelector('#checklist-count').textContent = completed + ' de ' + items.length;
  document.querySelector('#checklist-progress').value = completed;
}
checklist.addEventListener('change', () => {
  updateChecklist();
  try {
    localStorage.setItem(storageKey, JSON.stringify(items.filter(item => item.checked).map(item => item.value)));
  } catch {
    checklistStatus.textContent = 'El progreso está disponible hasta que cierres esta página.';
  }
});
if (location.hash === '#descargas') checklist.open = true;
window.addEventListener('hashchange', () => {
  if (location.hash === '#descargas') checklist.open = true;
});
updateChecklist();
