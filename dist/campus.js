const stripe = {
  course: 'https://buy.stripe.com/test_bJebJ17dXgEAal9dHue3e00',
};

const lang = document.documentElement.lang.startsWith('pt') ? 'pt' : 'es';
const base = document.documentElement.dataset.base || '';

const text = {
  es: {
    courses: [
      {title: 'Tu primer deploy', category: 'NUBE', thumbnail: 'assets/curso-cloud.webp', description: 'Publica una página y verifica que cargue correctamente.', available: true},
      {title: 'Diseña tu primera API', category: 'SOFTWARE', thumbnail: 'assets/curso-api.webp', description: 'Define un endpoint, su respuesta y sus casos de error.'},
      {title: 'Automatiza un proceso con IA', category: 'IA APLICADA', thumbnail: 'assets/curso-ai.webp', description: 'Convierte una tarea repetitiva en un flujo con resultados medibles.'},
    ],
    access: 'Acceso por 12 meses',
    soon: 'En preparación',
    priceSoon: 'US$10 · Precio previsto',
    buy: 'Probar compra',
    buyLabel: 'Probar la compra del curso Tu primer deploy en Stripe',
    videoError: 'No se pudo cargar el video. Puedes leer la clase más abajo.',
    count: ' de ',
    storageFallback: 'Tu progreso estará disponible hasta que cierres esta página.',
  },
  pt: {
    courses: [
      {title: 'Seu primeiro deploy', category: 'NUVEM', thumbnail: 'assets/curso-cloud.webp', description: 'Publique uma página e verifique se ela carrega corretamente.', available: true},
      {title: 'Crie sua primeira API', category: 'SOFTWARE', thumbnail: 'assets/curso-api.webp', description: 'Defina um endpoint, sua resposta e os cenários de erro.'},
      {title: 'Automatize um processo com IA', category: 'IA APLICADA', thumbnail: 'assets/curso-ai.webp', description: 'Transforme uma tarefa repetitiva em um fluxo com resultados mensuráveis.'},
    ],
    access: 'Acesso por 12 meses',
    soon: 'Em preparação',
    priceSoon: 'US$10 · Preço previsto',
    buy: 'Testar compra',
    buyLabel: 'Testar a compra do curso Seu primeiro deploy no Stripe',
    videoError: 'Não foi possível carregar o vídeo. Você pode ler o passo a passo abaixo.',
    count: ' de ',
    storageFallback: 'Seu progresso fica disponível até você fechar esta página.',
  },
}[lang];

const courseGrid = document.querySelector('#course-grid');
const template = document.querySelector('#course-card');
for (const course of text.courses) {
  const card = template.content.cloneNode(true);
  card.querySelector('.course-thumbnail').src = base + course.thumbnail;
  card.querySelector('.course-category').textContent = course.category;
  card.querySelector('.card-meta').textContent = course.available ? text.access : text.soon;
  card.querySelector('h3').textContent = course.title;
  card.querySelector('.card-description').textContent = course.description;
  card.querySelector('.card-price').textContent = course.available ? 'US$10' : text.priceSoon;
  if (course.available) {
    const buy = document.createElement('a');
    buy.href = stripe.course;
    buy.className = 'action';
    buy.textContent = text.buy;
    buy.setAttribute('aria-label', text.buyLabel);
    card.querySelector('.card-actions').append(buy);
  }
  courseGrid.append(card);
}

const video = document.querySelector('#preview-player');
const videoStatus = document.querySelector('#lesson-status');
const isMobile = matchMedia('(max-width: 600px)');
if (isMobile.matches && video.dataset.mobilePoster) video.poster = video.dataset.mobilePoster;
video.querySelector('source:last-of-type').addEventListener('error', () => {
  videoStatus.textContent = text.videoError;
  videoStatus.hidden = false;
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
  document.querySelector('#checklist-count').textContent = completed + text.count + items.length;
  document.querySelector('#checklist-progress').value = completed;
}
checklist.addEventListener('change', () => {
  updateChecklist();
  try {
    localStorage.setItem(storageKey, JSON.stringify(items.filter(item => item.checked).map(item => item.value)));
  } catch {
    checklistStatus.textContent = text.storageFallback;
  }
});
if (location.hash === '#descargas') checklist.open = true;
window.addEventListener('hashchange', () => {
  if (location.hash === '#descargas') checklist.open = true;
});
updateChecklist();
