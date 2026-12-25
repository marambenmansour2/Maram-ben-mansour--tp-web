// ===== 1. Mode sombre / clair (mémorisé dans le localStorage) =====
const themeToggle = document.getElementById('theme-toggle');

// Applique le thème enregistré lors de la visite précédente
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-mode');
  themeToggle.textContent = 'Mode clair';
}

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  themeToggle.textContent = isDark ? 'Mode clair' : 'Mode sombre';
});

// ===== 2. Bouton « retour en haut » =====
const backToTop = document.getElementById('back-to-top');

// Affiche le bouton seulement après avoir défilé 300 px
window.addEventListener('scroll', () => {
  backToTop.hidden = window.scrollY < 300;
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== 3. Animation des barres de compétences =====
// Chaque barre se remplit lorsqu'elle devient visible à l'écran.
const skillBars = document.querySelectorAll('.skill-level');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.level + '%';
      skillObserver.unobserve(entry.target); // une seule animation suffit
    }
  });
}, { threshold: 0.5 });

skillBars.forEach((bar) => skillObserver.observe(bar));

// ===== 4. Validation du formulaire de contact =====
const form = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');

// Affiche (ou efface) le message d'erreur associé à un champ
function setError(input, message) {
  document.getElementById(input.id + '-error').textContent = message;
  input.classList.toggle('invalid', message !== '');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  feedback.textContent = '';

  const name = form.elements['name'];
  const email = form.elements['email'];
  const message = form.elements['message'];
  let isValid = true;

  // Nom obligatoire
  if (name.value.trim() === '') {
    setError(name, 'Le nom est obligatoire.');
    isValid = false;
  } else {
    setError(name, '');
  }

  // E-mail au format valide (texte@domaine.extension)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    setError(email, 'Adresse e-mail invalide.');
    isValid = false;
  } else {
    setError(email, '');
  }

  // Message d'au moins 10 caractères
  if (message.value.trim().length < 10) {
    setError(message, 'Le message doit contenir au moins 10 caractères.');
    isValid = false;
  } else {
    setError(message, '');
  }

  if (isValid) {
    feedback.textContent = 'Merci ! Votre message a bien été envoyé.';
    form.reset();
  }
});