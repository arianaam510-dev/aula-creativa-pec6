// Búsqueda, filtros, ordenación y cuestionario del catálogo.
const courseList = document.querySelector('#course-list');
const courseCards = [...document.querySelectorAll('#course-list article')];
const originalOrder = new Map(courseCards.map((card, index) => [card, index]));
const searchInput = document.querySelector('#course-search');
const count = document.querySelector('[data-course-count]');
const emptyMessage = document.querySelector('#no-course-results');
const selectedFilters = {category: 'all', age: 'all', duration: 'all'};

const updateCourses = () => {
  const query = searchInput.value.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const [ageMin, ageMax] = selectedFilters.age === 'all'
    ? [0, 99]
    : selectedFilters.age.split('-').map(Number);
  let visibleCount = 0;

  courseCards.forEach((card) => {
    const cardText = card.textContent.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const lessons = Number(card.dataset.lessons);
    const matches = (!query || cardText.includes(query))
      && (selectedFilters.category === 'all' || card.dataset.category === selectedFilters.category)
      && Number(card.dataset.ageMax) >= ageMin
      && Number(card.dataset.ageMin) <= ageMax
      && (selectedFilters.duration === 'all'
        || (selectedFilters.duration === 'short' && lessons <= 6)
        || (selectedFilters.duration === 'complete' && lessons >= 4 && lessons <= 8));

    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  if (count) count.textContent = String(visibleCount);
  if (emptyMessage) emptyMessage.hidden = visibleCount > 0;
};

const bindFilterGroup = (selector, group, allowsToggle = false) => {
  document.querySelectorAll(selector).forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.getAttribute(`data-course-${group}-filter`);
      const isSelected = button.getAttribute('aria-pressed') === 'true';
      selectedFilters[group] = allowsToggle && isSelected ? 'all' : value;

      document.querySelectorAll(selector).forEach((filterButton) => {
        const pressed = filterButton === button && !(allowsToggle && isSelected);
        filterButton.setAttribute('aria-pressed', String(pressed));
      });

      updateCourses();
    });
  });
};

bindFilterGroup('[data-course-category-filter]', 'category');
bindFilterGroup('[data-course-age-filter]', 'age');
bindFilterGroup('[data-course-duration-filter]', 'duration', true);
searchInput?.addEventListener('input', updateCourses);

document.querySelector('[data-course-sort]')?.addEventListener('change', (event) => {
  const sorters = {
    popular: (a, b) => Number(b.dataset.reviews) - Number(a.dataset.reviews),
    rating: (a, b) => Number(b.dataset.rating) - Number(a.dataset.rating),
    newest: (a, b) => originalOrder.get(a) - originalOrder.get(b),
    duration: (a, b) => Number(a.dataset.lessons) - Number(b.dataset.lessons),
  };
  [...courseCards].sort(sorters[event.target.value] || sorters.newest).forEach((card) => courseList.append(card));
  updateCourses();
});

document.querySelector('[data-course-sort]')?.dispatchEvent(new Event('change'));

document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchInput?.focus();
  }
});

const quizChoices = document.querySelectorAll('[data-quiz-group]');
const quizStep = document.querySelector('#quiz-step');
const result = document.querySelector('#recommendation-result');

quizChoices.forEach((choice) => {
  choice.addEventListener('click', () => {
    document.querySelectorAll(`[data-quiz-group="${choice.dataset.quizGroup}"]`).forEach((option) => {
      option.setAttribute('aria-pressed', String(option === choice));
    });
    const answeredGroups = new Set(
      [...quizChoices]
        .filter((option) => option.getAttribute('aria-pressed') === 'true')
        .map((option) => option.dataset.quizGroup),
    );
    if (quizStep) quizStep.textContent = `Paso ${Math.min(answeredGroups.size + 1, 3)} de 3`;
  });
});

document.querySelector('[data-course-recommendation]')?.addEventListener('click', () => {
  const answers = Object.fromEntries(
    [...quizChoices]
      .filter((choice) => choice.getAttribute('aria-pressed') === 'true')
      .map((choice) => [choice.dataset.quizGroup, choice.dataset.quizValue]),
  );

  if (!answers.age || !answers.interest || !answers.format) {
    if (result) {
      result.textContent = 'Selecciona una respuesta en cada pregunta para recibir una recomendación.';
      result.hidden = false;
    }
    return;
  }

  const [ageMin, ageMax] = answers.age.split('-').map(Number);
  const recommendation = courseCards.find((card) => {
    const lessons = Number(card.dataset.lessons);
    const ageMatches = Number(card.dataset.ageMax) >= ageMin && Number(card.dataset.ageMin) <= ageMax;
    const interestMatches = card.dataset.category === answers.interest;
    const formatMatches = answers.format === 'short' ? lessons <= 6 : lessons >= 4 && lessons <= 8;
    return ageMatches && interestMatches && formatMatches;
  });

  if (result) {
    result.textContent = recommendation
      ? `Curso recomendado: ${recommendation.querySelector('h3').textContent.trim()}.`
      : 'No encontramos una coincidencia exacta. Prueba otra combinación de respuestas.';
    result.hidden = false;
  }
});


// Ficha rápida para los cursos sin página de detalle independiente.
document.querySelectorAll('[data-detalle]').forEach(boton => {
  boton.addEventListener('click', () => {
    const tarjeta = boton.closest('article');
    const imagen = tarjeta.querySelector('img');
    const vista = document.querySelector('#imagen-detalle-rapido');
    vista.src = imagen.getAttribute('src');
    vista.alt = imagen.alt;
    document.querySelector('#titulo-detalle-rapido').textContent = tarjeta.querySelector('h3').textContent;
    document.querySelector('#datos-detalle-rapido').textContent = `${tarjeta.dataset.ageMin}–${tarjeta.dataset.ageMax} años · ${tarjeta.dataset.lessons} lecciones`;
    document.querySelector('#texto-detalle-rapido').textContent = tarjeta.querySelector('h3 + p').textContent;
    document.querySelector('#docente-detalle-rapido').textContent = tarjeta.querySelector('.docente').textContent.trim();
    document.querySelector('#detalle-rapido').showModal();
  });
});
