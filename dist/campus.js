const stripe = {
  course: 'https://buy.stripe.com/test_bJebJ17dXgEAal9dHue3e00',
};

const courses = [
  {title: 'Seu primeiro deploy', category: 'NUVEM', thumbnail: 'assets/curso-cloud.webp', description: 'Publique uma página e verifique se ela carrega corretamente.', available: true},
  {title: 'Crie sua primeira API', category: 'SOFTWARE', thumbnail: 'assets/curso-api.webp', description: 'Defina um endpoint, sua resposta e os cenários de erro.'},
  {title: 'Automatize um processo com IA', category: 'IA APLICADA', thumbnail: 'assets/curso-ai.webp', description: 'Transforme uma tarefa repetitiva em um fluxo com resultados mensuráveis.'},
];

const courseGrid = document.querySelector('#course-grid');
const template = document.querySelector('#course-card');
for (const course of courses) {
  const card = template.content.cloneNode(true);
  card.querySelector('.course-thumbnail').src = course.thumbnail;
  card.querySelector('.course-category').textContent = course.category;
  card.querySelector('.card-meta').textContent = course.available ? 'Acesso por 12 meses' : 'Em preparação';
  card.querySelector('h3').textContent = course.title;
  card.querySelector('.card-description').textContent = course.description;
  card.querySelector('.card-price').textContent = course.available ? 'US$10' : 'US$10 · Preço previsto';
  if (course.available) {
    const buy = document.createElement('a');
    buy.href = stripe.course;
    buy.className = 'action';
    buy.textContent = 'Testar compra';
    buy.setAttribute('aria-label', 'Testar a compra do curso Seu primeiro deploy no Stripe');
    card.querySelector('.card-actions').append(buy);
  }
  courseGrid.append(card);
}

const video = document.querySelector('#preview-player');
const videoStatus = document.querySelector('#lesson-status');
const isMobile = matchMedia('(max-width: 600px)');
if (isMobile.matches) video.poster = 'assets/aula-rtd-9x16.jpg';
video.querySelector('source:last-of-type').addEventListener('error', () => {
  videoStatus.textContent = 'Não foi possível carregar o vídeo. Você pode ler o passo a passo abaixo.';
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
  document.querySelector('#checklist-count').textContent = completed + ' de ' + items.length;
  document.querySelector('#checklist-progress').value = completed;
}
checklist.addEventListener('change', () => {
  updateChecklist();
  try {
    localStorage.setItem(storageKey, JSON.stringify(items.filter(item => item.checked).map(item => item.value)));
  } catch {
    checklistStatus.textContent = 'Seu progresso fica disponível até você fechar esta página.';
  }
});
if (location.hash === '#descargas') checklist.open = true;
window.addEventListener('hashchange', () => {
  if (location.hash === '#descargas') checklist.open = true;
});
updateChecklist();
