const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('open')));

const filters = document.querySelectorAll('.filter');
const destinationCards = document.querySelectorAll('.destination-card');
filters.forEach(filter => filter.addEventListener('click', () => {
  filters.forEach(item => item.classList.remove('active'));
  filter.classList.add('active');
  const region = filter.dataset.filter;
  destinationCards.forEach(card => { card.hidden = region !== 'all' && card.dataset.region !== region; });
}));

document.querySelectorAll('.save').forEach(button => button.addEventListener('click', () => {
  button.classList.toggle('saved');
  button.textContent = button.classList.contains('saved') ? '♥' : '♡';
}));

const plannerForm = document.querySelector('#planner-form');
plannerForm?.addEventListener('submit', event => {
  event.preventDefault();
  const message = plannerForm.querySelector('.form-message');
  const details = new FormData(plannerForm);
  const name = details.get('name');
  const destination = details.get('destination');
  const style = details.get('style');
  message.textContent = `Thanks, ${name || 'traveller'}! We’ll shape a ${style?.toLowerCase() || 'personal'} journey${destination ? ` for ${destination}` : ''} and be in touch soon.`;
  plannerForm.reset();
});

const newsletter = document.querySelector('#newsletter');
newsletter?.addEventListener('submit', event => {
  event.preventDefault();
  newsletter.querySelector('.newsletter-message').textContent = 'You’re on the list ✦';
  newsletter.reset();
});

const stories = [
  ['RoamBharat made our first trip to India feel effortless and full of surprises. The best bits were the ones we could never have found ourselves.', 'Nisha & Pranav', 'Mumbai to Kerala · 10 days'],
  ['Every detail felt personal, from our old-city walk to the tiny family kitchen in Jaipur. We came home with a new favourite country.', 'Maya & Arjun', 'London to Rajasthan · 8 days'],
  ['A beautifully paced trip. We had a plan, but still had room to follow the sound of music down a street in Fort Kochi.', 'Rhea Kapoor', 'Bengaluru to Kerala · 6 days']
];
let storyIndex = 0;
function renderStory() { document.querySelector('#quote').textContent = stories[storyIndex][0]; document.querySelector('#quote-name').textContent = stories[storyIndex][1]; document.querySelector('#quote-meta').textContent = stories[storyIndex][2]; }
document.querySelector('.slider-next')?.addEventListener('click', () => { storyIndex = (storyIndex + 1) % stories.length; renderStory(); });
document.querySelector('.slider-prev')?.addEventListener('click', () => { storyIndex = (storyIndex - 1 + stories.length) % stories.length; renderStory(); });

const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('roambharat-theme');
if (savedTheme === 'dark') document.body.classList.add('dark');
function updateThemeButton() {
  const dark = document.body.classList.contains('dark');
  themeToggle.textContent = dark ? '☀' : '☾';
  themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  themeToggle.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
}
updateThemeButton();
themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('roambharat-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  updateThemeButton();
});

const surpriseButton = document.querySelector('.surprise-btn');
const surpriseDestinations = ['Rajasthan', 'Kerala', 'Goa', 'Sikkim', 'Varanasi', 'Andaman Islands'];
surpriseButton?.addEventListener('click', () => {
  const destination = surpriseDestinations[Math.floor(Math.random() * surpriseDestinations.length)];
  const destinationSelect = document.querySelector('select[name="destination"]');
  if (destinationSelect) {
    const option = [...destinationSelect.options].find(item => item.textContent === destination);
    if (option) destinationSelect.value = destination;
  }
  document.querySelector('#planner')?.scrollIntoView({ behavior: 'smooth' });
  const nameField = document.querySelector('input[name="name"]');
  nameField?.focus({ preventScroll: true });
  const message = document.querySelector('.planner-note');
  if (message) message.textContent = `✦ We picked ${destination} for your next story.`;
});

const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); } });
}, { threshold: 0.12 }) : null;
document.querySelectorAll('.section, .experience-section, .planner-section, .destination-card, .step').forEach(element => {
  element.classList.add('reveal-on-scroll');
  revealObserver?.observe(element);
});

document.querySelectorAll('.experience-item').forEach(item => {
  item.addEventListener('click', () => {
    const willOpen = item.getAttribute('aria-expanded') !== 'true';
    document.querySelectorAll('.experience-item').forEach(other => {
      other.setAttribute('aria-expanded', 'false');
      other.classList.remove('expanded');
    });
    item.setAttribute('aria-expanded', String(willOpen));
    item.classList.toggle('expanded', willOpen);
  });
});
