const { readJSON, debounce } = (() => {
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
return { readJSON, debounce };
})();
const { requestJSON, loadJSON } = (() => {
async function requestJSON(url, options) {
    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error('HTTP ' + response.status);
    }
    return response.json();
}
function loadJSON(file) {
    return requestJSON('./data/' + file);
}
return { requestJSON, loadJSON };
})();
const { showState } = (() => {
const messages = { loading: 'Загрузка…', empty: 'Пока ничего нет', error: 'Ошибка загрузки' };
function showState(name, state, details = '') {
    const status = document.querySelector(`#${name}-status`);
    status.hidden = state === 'success';
    status.textContent = state === 'success' ? '' : messages[state] + (details && ': ' + details);
    document.querySelector(`#${name}-retry`).hidden = state !== 'error';
    document.querySelector(`#${name}-content`).hidden = state !== 'success';
}
return { showState };
})();
const { initTheme } = (() => {
function initTheme() {
const themeBtn = document.querySelector('.theme-toggle');
console.log('Кнопка темы:', themeBtn);
function updateThemeButton() {
    const isDark = document.body.classList.contains('dark');
    themeBtn.textContent = isDark ? '☀' : '☾';
    themeBtn.setAttribute(
        'aria-label',
        isDark ? 'Переключить на светлую тему' : 'Переключить на тёмную тему'
    );
    themeBtn.setAttribute('aria-pressed', String(isDark));
}
themeBtn.addEventListener('click', (event) => {
    console.log(event.type, event.target);
    document.body.classList.toggle('dark');
    updateThemeButton();
    localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});
document.body.classList.toggle('dark', localStorage.getItem('theme') === 'dark');
updateThemeButton();
}
return { initTheme };
})();
const { initFAQ } = (() => {
function initFAQ() {
const questions = document.querySelectorAll('.faq-question');
console.log('Найдено вопросов FAQ:', questions.length);
function setFaqState(button, isOpen) {
    const item = button.closest('.faq-item');
    const icon = button.querySelector('.icon');
    item.classList.toggle('active', isOpen);
    button.setAttribute('aria-expanded', String(isOpen));
    icon.textContent = isOpen ? '−' : '+';
}
function closeAllFaq() {
    for (const button of questions) {
        setFaqState(button, false);
    }
}
for (const button of questions) {
    button.addEventListener('click', () => {
        const item = button.closest('.faq-item');
        const wasOpen = item.classList.contains('active');
        closeAllFaq();
        if (!wasOpen) {
            setFaqState(button, true);
        }
    });
}
}
return { initFAQ };
})();
const { initForm } = (() => {
function initForm() {
const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#contact-name');
const emailInput = document.querySelector('#contact-email');
const phoneInput = document.querySelector('#contact-phone');
const serviceSelect = document.querySelector('#contact-service');
const messageInput = document.querySelector('#contact-message');
const agreementInput = document.querySelector('#contact-agreement');
const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const phoneError = document.querySelector('#phone-error');
const serviceError = document.querySelector('#service-error');
const messageError = document.querySelector('#message-error');
const agreementError = document.querySelector('#agreement-error');
const messageCounter = document.querySelector('#message-counter');
const formStatus = document.querySelector('#form-status');
const spinner = formStatus.querySelector('.spinner');
const statusText = document.querySelector('#status-text');
const sendBtn = document.querySelector('#send-btn');
let sending = false;
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;
function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle('invalid', message !== '');
    input.classList.toggle('valid', message === '');
    input.setAttribute('aria-invalid', String(message !== ''));
    return message === '';
}
function validateName() {
    const value = nameInput.value.trim();
    let message = '';
    if (value === '') {
        message = 'Введите имя';
    } else if (value.length < 2 || value.length > 50) {
        message = 'Имя должно содержать от 2 до 50 символов';
    } else if (!nameRe.test(value)) {
        message = 'Имя может содержать только буквы, пробел и дефис';
    }
    return showResult(nameInput, nameError, message);
}
function validateEmail() {
    const value = emailInput.value.trim();
    let message = '';
    if (value === '') {
        message = 'Введите email';
    } else if (!emailRe.test(value)) {
        message = 'Введите корректный email, например student@example.com';
    }
    return showResult(emailInput, emailError, message);
}
function validatePhone() {
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, '');
    let message = '';
    if (phone === '') {
        message = 'Введите номер телефона';
    } else if (!phoneRe.test(phone)) {
        message = 'Номер должен быть в формате +996 (700) 123-456';
    }
    return showResult(phoneInput, phoneError, message);
}
function validateService() {
    const message = serviceSelect.value === '' ? 'Выберите услугу' : '';
    return showResult(serviceSelect, serviceError, message);
}
function validateMessage() {
    const length = messageInput.value.trim().length;
    let message = '';
    if (length < 10) {
        message = 'Сообщение должно содержать минимум 10 символов';
    } else if (length > 500) {
        message = 'Сообщение не должно превышать 500 символов';
    }
    return showResult(messageInput, messageError, message);
}
function validateAgreement() {
    const message = agreementInput.checked ? '' : 'Необходимо дать согласие на обработку данных';
    return showResult(agreementInput, agreementError, message);
}
function formatPhone(value) {
    let digits = value.replace(/\D/g, '');
    if (digits.startsWith('996') && (value.trim().startsWith('+') || digits.length > 9)) {
        digits = digits.slice(3);
    }
    digits = digits.slice(0, 9);
    let result = digits ? `+996 (${digits.slice(0, 3)}` : '';
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}
phoneInput.addEventListener('input', () => {
    phoneInput.value = formatPhone(phoneInput.value);
});
function updateMessageCounter() {
    messageCounter.textContent = messageInput.value.length + ' / 500';
}
messageInput.addEventListener('input', updateMessageCounter);
const fields = [
    {element: nameInput, validate: validateName, eventName: 'input'},
    {element: emailInput, validate: validateEmail, eventName: 'input'},
    {element: phoneInput, validate: validatePhone, eventName: 'input'},
    {element: serviceSelect, validate: validateService, eventName: 'change'},
    {element: messageInput, validate: validateMessage, eventName: 'input'},
    {element: agreementInput, validate: validateAgreement, eventName: 'change'}
];
fields.forEach(({element, validate, eventName}) => {
    element.addEventListener(eventName, () => {
        if (element.classList.contains('invalid')) {
            validate();
        }
    });
});
function hideStatus() {
    if (!sending) formStatus.hidden = true;
}
contactForm.addEventListener('input', hideStatus);
contactForm.addEventListener('change', hideStatus);
function setState(type, message = '') {
    formStatus.classList.remove('loading', 'success', 'error');
    formStatus.classList.add(type);
    formStatus.hidden = false;
    spinner.hidden = type !== 'loading';
    statusText.textContent = message;
    [...contactForm.elements].forEach(element => {
        element.disabled = type === 'loading';
    });
}
function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) resolve('Заявка принята!');
            else reject(new Error('Ошибка отправки. Попробуйте ещё раз.'));
        }, 2000);
    });
}
function testSendForm(success) {
    sendForm(success)
        .then(result => console.log(result))
        .catch(err => console.log(err.message))
        .finally(() => console.log('Завершено'));
}
function clearFormState() {
    const errors = [nameError, emailError, phoneError, serviceError, messageError, agreementError];
    fields.forEach(({element}) => {
        element.classList.remove('valid', 'invalid');
        element.removeAttribute('aria-invalid');
    });
    errors.forEach(error => {
        error.textContent = '';
    });
    updateMessageCounter();
}
contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;
    const checks = [validateName(), validateEmail(), validatePhone(),
        validateService(), validateMessage(), validateAgreement()];
    if (!checks.every(Boolean)) {
        contactForm.querySelector('.invalid')?.focus();
        return;
    }
    const data = Object.fromEntries(new FormData(contactForm));
    console.log('Данные формы:', data);
    sending = true;
    setState('loading', 'Отправляем...');
    try {
        const result = await sendForm(Math.random() > 0.3);
        contactForm.reset();
        clearFormState();
        localStorage.removeItem('draft');
        setState('success', 'Спасибо, ' + data.name.trim() + '! ' + result);
    } catch (err) {
        setState('error', err.message);
    } finally {
        sending = false;
        [...contactForm.elements].forEach(element => {
            element.disabled = false;
        });
    }
});
document.querySelector('#services-list').addEventListener('click', event => {
        const button = event.target.closest('.service-order');
        if (!button || sending) return;
        serviceSelect.value = button.dataset.service;
        if (serviceSelect.classList.contains('invalid')) {
            validateService();
        }
        hideStatus();
        contactForm.scrollIntoView({behavior: 'smooth', block: 'center'});
        nameInput.focus({preventScroll: true});
    });
updateMessageCounter();
messageInput.value = localStorage.getItem('draft') ?? '';
updateMessageCounter();
messageInput.addEventListener('input', () => {
    localStorage.setItem('draft', messageInput.value);
});
}
return { initForm };
})();
const { initVisits } = (() => {
function initVisits() {
const visits = Number(sessionStorage.getItem('visits') ?? 0) + 1;
sessionStorage.setItem('visits', String(visits));
document.querySelector('#visits').textContent = visits;
}
return { initVisits };
})();
const { setProjects } = (() => {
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
function setProjects(data) {
    projects = data;
    query = searchInput.value;
    updateProjects();
    logDemo();
}
return { setProjects };
})();
const { setServices } = (() => {
const list = document.querySelector('#services-list');
function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
}
function setServices(services) {
    list.replaceChildren(...services.map((service, index) => {
        const card = element('article', 'service-card', '');
        const button = element('button', 'service-order', 'Заказать');
        button.type = 'button';
        button.dataset.service = service.type;
        card.append(
            element('span', 'service-icon', service.icon),
            element('span', 'card-number', String(index + 1).padStart(2, '0')),
            element('h3', '', service.title),
            element('p', '', service.description),
            button,
            element('span', 'card-arrow', '↗')
        );
        return card;
    }));
}
return { setServices };
})();
const { setReviews } = (() => {
let reviews = [];
let currentIndex = 0;
const reviewText = document.querySelector('#review-text');
const reviewAuthor = document.querySelector('#review-author');
const reviewStars = document.querySelector('#review-stars');
const reviewAvatar = document.querySelector('#review-avatar');
const reviewCounter = document.querySelector('#review-counter');
function renderSlide() {
    const review = reviews[currentIndex];
    reviewText.textContent = '«' + review.text + '»';
    reviewAuthor.textContent = review.author;
    reviewStars.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    reviewStars.setAttribute('aria-label', 'Оценка: ' + review.rating + ' из 5');
    reviewCounter.textContent =
        String(currentIndex + 1).padStart(2, '0') + ' / ' +
        String(reviews.length).padStart(2, '0');
}
function nextSlide() {
    if (!reviews.length) return;
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}
function prevSlide() {
    if (!reviews.length) return;
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}
const prevBtn = document.querySelector('#prev-review');
const nextBtn = document.querySelector('#next-review');
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);
const slider = document.querySelector('.reviews-slider');
let intervalId = null;
function startSlider() {
    if (intervalId !== null) return;
    intervalId = setInterval(nextSlide, 1000);
}
function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}
slider.addEventListener('mouseenter', stopSlider);
slider.addEventListener('mouseleave', startSlider);
function setReviews(data) {
    stopSlider();
    reviews = data;
    currentIndex = 0;
    if (!reviews.length) return;
    renderSlide();
    startSlider();
}
return { setReviews };
})();
const { reload } = (() => {
const sections = [['projects', setProjects], ['services', setServices], ['reviews', setReviews]];
const buttons = sections.map(([name]) => document.querySelector(`#${name}-retry`));
let loading = false;
async function reload() {
    if (loading) return;
    loading = true;
    buttons.forEach(button => button.disabled = true);
    try {
        sections.forEach(([name]) => showState(name, 'loading'));
        const data = await Promise.all(sections.map(([name]) => loadJSON(name + '.json')));
        sections.forEach(([name, set], i) => {
            set(data[i]);
            showState(name, data[i].length ? 'success' : 'empty');
        });
    } catch (err) {
        setReviews([]);
        sections.forEach(([name]) => showState(name, 'error', err.message));
    } finally {
        loading = false;
        buttons.forEach(button => button.disabled = false);
    }
}
buttons.forEach(button => button.addEventListener('click', reload));
return { reload };
})();
const { loadBlog } = (() => {
const base = 'https://jsonplaceholder.typicode.com';
const list = document.querySelector('#blog-list');
const search = document.querySelector('#blog-search');
const select = document.querySelector('#blog-author');
const more = document.querySelector('#blog-more');
const retry = document.querySelector('#blog-retry');
let posts = [];
let users = [];
let limit = 6;
let loading = false;
function element(tag, text = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
}
function createCard(post) {
    const card = element('article');
    card.className = 'blog-card';
    const author = users.find(user => user.id === post.userId);
    const button = element('button', 'Читать подробнее');
    button.type = 'button';
    button.className = 'filter-button';
    const comments = element('div');
    let busy = false;
    let loaded = false;
    button.addEventListener('click', async () => {
        if (busy || loaded) return;
        busy = true;
        button.disabled = true;
        comments.replaceChildren(element('p', 'Загрузка…'));
        try {
            const data = await requestJSON(`${base}/posts/${post.id}/comments`);
            comments.replaceChildren(...data.map(item => {
                const block = element('div');
                block.append(element('strong', item.name), element('p', item.body));
                return block;
            }));
            if (!data.length) comments.append(element('p', 'Комментариев нет'));
            loaded = true;
            button.hidden = true;
        } catch (err) {
            comments.replaceChildren(element('p', 'Ошибка: ' + err.message));
            button.textContent = 'Повторить';
        } finally {
            busy = false;
            button.disabled = false;
        }
    });
    card.append(element('h3', post.title), element('p', post.body),
        element('small', author?.name ?? 'Неизвестный автор'), button, comments);
    return card;
}
function render() {
    const query = search.value.trim().toLowerCase();
    const filtered = posts.filter(post =>
        post.title.toLowerCase().includes(query) &&
        (select.value === 'all' || post.userId === Number(select.value)));
    list.replaceChildren(...filtered.slice(0, limit).map(createCard));
    if (!filtered.length) list.append(element('p', 'Ничего не найдено'));
    more.hidden = limit >= filtered.length;
}
async function loadBlog() {
    if (loading) return;
    loading = true;
    retry.disabled = true;
    showState('blog', 'loading');
    try {
        [posts, users] = await Promise.all([requestJSON(base + '/posts'), requestJSON(base + '/users')]);
        select.replaceChildren(new Option('Все авторы', 'all'), ...users.map(user => new Option(user.name, user.id)));
        render();
        showState('blog', posts.length ? 'success' : 'empty');
    } catch (err) {
        showState('blog', 'error', err.message);
    } finally {
        loading = false;
        retry.disabled = false;
    }
}
function resetAndRender() {
    limit = 6;
    render();
}
search.addEventListener('input', resetAndRender);
select.addEventListener('change', resetAndRender);
more.addEventListener('click', () => {
    limit += 6;
    render();
});
retry.addEventListener('click', loadBlog);
return { loadBlog };
})();
const { demo } = (() => {
const base = 'https://jsonplaceholder.typicode.com/posts';
const headers = { 'Content-Type': 'application/json' };
const post = { title: 'Demo', body: 'Text', userId: 1 };
async function demo() {
    console.log('GET', await requestJSON(base + '/1'));
    for (const method of ['POST', 'PUT', 'PATCH']) {
        const url = method === 'POST' ? base : base + '/1';
        const body = method === 'PATCH' ? { title: 'New' } : post;
        console.log(method, await requestJSON(url, { method, headers, body: JSON.stringify(body) }));
    }
    console.log('DELETE', await requestJSON(base + '/1', { method: 'DELETE' }));
}
return { demo };
})();
(() => {
async function init() {
    initTheme();
    initFAQ();
    initForm();
    initVisits();
    await Promise.allSettled([reload(), loadBlog()]);
}
init().catch(console.error);
})();