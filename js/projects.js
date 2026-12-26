function readJSON(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch (err) {
        console.warn('Повреждённый JSON в ключе ' + key, err);
        return fallback;
    }
}
function debounce(fn, delay = 300) {
    let timerId;
    const debounced = (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
    debounced.cancel = () => clearTimeout(timerId);
    return debounced;
}
let projects = [];
const projectsList = document.querySelector('#projects-list');
const categoryButtons = document.querySelectorAll('.category');
const techSelect = document.querySelector('#tech');
const sortSelect = document.querySelector('#sort');
const countText = document.querySelector('#count');
const emptyState = document.querySelector('#empty-state');
const showMoreBtn = document.querySelector('#show-more');
let category = 'all';
let technology = 'all';
let sortBy = 'default';
let limit = 4;
let query = '';
const favoritesToggle = document.querySelector('#favorites-toggle');
const favoritesCount = document.querySelector('#favorites-count');
const savedFavorites = readJSON('favorites', []);
let favorites = Array.isArray(savedFavorites) ? savedFavorites : [];
let onlyFavorites = false;
function updateFavoritesButton() {
    favoritesCount.textContent = favorites.length;
    favoritesToggle.firstChild.textContent = (onlyFavorites ? '♥' : '♡') + ' Избранное (';
    favoritesToggle.classList.toggle('active', onlyFavorites);
    favoritesToggle.setAttribute('aria-pressed', String(onlyFavorites));
}
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoritesButton();
    updateProjects();
    const heart = projectsList.querySelector('[data-id="' + id + '"]');
    (heart ?? favoritesToggle).focus({preventScroll: true});
}
function filterFavorites(items) {
    return onlyFavorites ? items.filter(p => favorites.includes(p.id)) : items;
}
favoritesToggle.addEventListener('click', () => {
    onlyFavorites = !onlyFavorites;
    limit = 4;
    updateFavoritesButton();
    updateProjects();
});
function createProjectCard(project) {
    const card = document.createElement('article');
    card.classList.add('project-card');
    const image = document.createElement('img');
    image.classList.add('project-image');
    image.src = project.image;
    image.alt = project.title;
    const body = document.createElement('div');
    body.classList.add('project-body');
    const title = document.createElement('h3');
    title.textContent = project.title;
    const description = document.createElement('p');
    description.classList.add('project-description');
    description.textContent = project.description;
    const tags = document.createElement('div');
    tags.classList.add('project-tags');
    project.technologies.forEach(tech => {
        const tag = document.createElement('span');
        tag.classList.add('tag');
        tag.textContent = tech;
        tags.appendChild(tag);
    });
    const info = document.createElement('div');
    info.classList.add('project-info');
    const rating = document.createElement('span');
    rating.classList.add('project-rating');
    rating.textContent = '★'.repeat(project.rating) + '☆'.repeat(5 - project.rating);
    rating.setAttribute('aria-label', 'Рейтинг: ' + project.rating + ' из 5');
    const year = document.createElement('span');
    year.textContent = project.year;
    info.appendChild(rating);
    info.appendChild(year);
    body.appendChild(title);
    body.appendChild(description);
    body.appendChild(tags);
    body.appendChild(info);
    card.appendChild(image);
    card.appendChild(body);
    const isFavorite = favorites.includes(project.id);
    const heart = document.createElement('button');
    heart.type = 'button';
    heart.classList.add('favorite-button');
    heart.dataset.id = project.id;
    heart.textContent = isFavorite ? '♥' : '♡';
    heart.setAttribute('aria-pressed', String(isFavorite));
    heart.setAttribute('aria-label', 'Избранное: ' + project.title);
    heart.addEventListener('click', () => toggleFavorite(project.id));
    card.appendChild(heart);
    return card;
}
function renderProjects(projects, limit = 4) {
    projectsList.textContent = '';
    const visibleProjects = projects.slice(0, limit);
    visibleProjects.forEach(project => {
        projectsList.appendChild(createProjectCard(project));
    });
}
function filterProjects(projects, category = 'all') {
    if (category === 'all') {
        return projects;
    }
    return projects.filter(project => project.category === category);
}
function filterByTechnology(projects, technology = 'all') {
    if (technology === 'all') {
        return projects;
    }
    return projects.filter(project => project.technologies.includes(technology));
}
function sortProjects(projects, sortBy = 'default') {
    const sorted = [...projects];
    if (sortBy === 'name-asc') {
        sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'name-desc') {
        sorted.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === 'rating') {
        sorted.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'year') {
        sorted.sort((a, b) => b.year - a.year);
    }
    return sorted;
}
function updateCounter(count) {
    const shown = Math.min(count, limit);
    countText.textContent =
        'Найдено: ' + count + ' из ' + projects.length + ' · Показано: ' + shown;
}
function updateEmptyState(projects) {
    emptyState.classList.toggle('hidden', projects.length > 0);
    showMoreBtn.classList.toggle('hidden', limit >= projects.length);
}
function updateProjects() {
    const bySearch = searchProjects(projects, query);
    const byCategory = filterProjects(bySearch, category);
    const byTechnology = filterByTechnology(byCategory, technology);
    const sorted = sortProjects(filterFavorites(byTechnology), sortBy);
    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
}
function showMore() {
    limit += 4;
    updateProjects();
}
categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        category = button.dataset.category;
        categoryButtons.forEach(item => {
            item.classList.toggle('active', item === button);
        });
        limit = 4;
        saveFilters();
        updateProjects();
    });
});
techSelect.addEventListener('change', () => {
    technology = techSelect.value;
    limit = 4;
    saveFilters();
    updateProjects();
});
sortSelect.addEventListener('change', () => {
    sortBy = sortSelect.value;
    limit = 4;
    saveFilters();
    updateProjects();
});
showMoreBtn.addEventListener('click', showMore);
const searchInput = document.querySelector('#project-search');
const searchClear = document.querySelector('#search-clear');
function searchProjects(projects, query = '') {
    query = query.trim().toLowerCase();
    return projects.filter(project =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some(tech => tech.toLowerCase().includes(query))
    );
}
const delayedUpdate = debounce(updateProjects, 300);
searchInput.addEventListener('input', () => {
    query = searchInput.value;
    limit = 4;
    if (query === '') {
        delayedUpdate.cancel();
        updateProjects();
    } else {
        delayedUpdate();
    }
});
searchClear.addEventListener('click', () => {
    searchInput.value = '';
    query = '';
    limit = 4;
    delayedUpdate.cancel();
    updateProjects();
    searchInput.focus();
});
function saveFilters() {
    localStorage.setItem('filters', JSON.stringify({category, technology, sortBy}));
}
function restoreFilters() {
    const saved = readJSON('filters', {});
    const allowed = (select, value) => [...select.options].some(o => o.value === value);
    if ([...categoryButtons].some(b => b.dataset.category === saved.category)) category = saved.category;
    if (allowed(techSelect, saved.technology)) technology = saved.technology;
    if (allowed(sortSelect, saved.sortBy)) sortBy = saved.sortBy;
    categoryButtons.forEach(b => b.classList.toggle('active', b.dataset.category === category));
    techSelect.value = technology;
    sortSelect.value = sortBy;
}
restoreFilters();
updateFavoritesButton();
function logDemo() {
const projectTitles = projects.map(project => project.title);
console.log('Названия проектов:', projectTitles);
const foundProject = projects.find(project => project.id === 5);
console.log('Проект с id = 5:', foundProject);
const missingProject = projects.find(project => project.id === 999);
console.log('Проект с id = 999:', missingProject);
if (missingProject) {
    console.log(missingProject.title);
} else {
    console.log('Проект с таким ID не найден');
}
const hasReact = projects.some(project => project.technologies.includes('React'));
const hasAngular = projects.some(project => project.technologies.includes('Angular'));
console.log('Есть проект с React:', hasReact);
console.log('Есть проект с Angular:', hasAngular);
const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);
console.log(typeof projects, typeof jsonProjects);
console.log(projects.length, restoredProjects.length);
}
export function setProjects(data) {
    projects = data;
    query = searchInput.value;
    updateProjects();
    logDemo();
}
