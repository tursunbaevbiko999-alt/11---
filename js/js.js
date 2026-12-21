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
    // ===== ЛР 14: сохранение темы =====
    localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});
document.body.classList.toggle('dark', localStorage.getItem('theme') === 'dark');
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
const reviews = [
    {
        text: 'Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!',
        author: 'Алина М.',
        rating: 2
    },
    {
        text: 'Понятная структура и удобная навигация. Видно, что проект развивается.',
        author: 'Бакыт К.',
        rating: 2
    },
    {
        text: 'Тёмная тема, FAQ и слайдер работают без перезагрузки страницы. Здорово!',
        author: 'Айдана С.',
        rating: 1
    }
];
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
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}
function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();  
}
const prevBtn = document.querySelector('#prev-review');
const nextBtn = document.querySelector('#next-review');
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);
renderSlide();
updateThemeButton();
const projects = [
    {
        id: 1,
        title: "Creative Studio",
        description: "Лендинг креативной студии с крупным заголовком и портфолио.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 3,
        year: 2024,
        image: "img/landing-1.jpg"
    },
    {
        id: 2,
        title: "Coffee Point",
        description: "Одностраничный сайт кофейни с меню и формой заказа.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2023,
        image: "img/landing-2.jpg"
    },
    {
        id: 3,
        title: "Travel Kyrgyzstan",
        description: "Лендинг о путешествиях по Кыргызстану с галереей мест.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 3,
        year: 2025,
        image: "img/landing-3.jpg"
    },
    {
        id: 4,
        title: "Fitness Club",
        description: "Адаптивный лендинг фитнес-клуба с тарифами и расписанием.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2026,
        image: "img/landing-4.jpg"
    },
    {
        id: 5,
        title: "Sneaker Store",
        description: "Интернет-магазин кроссовок с каталогом и корзиной.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2025,
        image: "img/shop-1.jpg"
    },
    {
        id: 6,
        title: "Book Market",
        description: "Магазин книг с карточками товаров и рейтингом.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2024,
        image: "img/shop-2.jpg"
    },
    {
        id: 7,
        title: "Tech Gadgets",
        description: "Магазин гаджетов с фильтрами по цене и бренду.",
        category: "shop",
        technologies: ["HTML", "CSS", "React"],
        rating: 4,
        year: 2026,
        image: "img/shop-3.jpg"
    },
    {
        id: 8,
        title: "Flower Shop",
        description: "Небольшой магазин цветов с доставкой по городу.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 2,
        year: 2023,
        image: "img/shop-4.jpg"
    },
    {
        id: 9,
        title: "Task Manager",
        description: "Приложение для списка задач с отметкой выполнения.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "img/app-1.jpg"
    },
    {
        id: 10,
        title: "Weather Now",
        description: "Приложение с прогнозом погоды для выбранного города.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "img/app-2.jpg"
    },
    {
        id: 11,
        title: "Budget Tracker",
        description: "Учёт доходов и расходов с итоговой статистикой.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 4,
        year: 2024,
        image: "img/app-3.jpg"
    },
    {
        id: 12,
        title: "Quiz Master",
        description: "Приложение-викторина с вопросами и подсчётом баллов.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2023,
        image: "img/app-4.jpg"
    }
];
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

// ===== ЛР 14: чтение JSON и избранное =====
function readJSON(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch (err) {
        console.warn('Повреждённый JSON в ключе ' + key, err);
        return fallback;
    }
}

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
    // ===== ЛР 14: сердечко на карточке =====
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
    // ===== ЛР 14: фильтр избранного =====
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

// ===== ЛР 14: debounce для поиска =====
function debounce(fn, delay = 300) {
    let timerId;
    const debounced = (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
    debounced.cancel = () => clearTimeout(timerId);
    return debounced;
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

// ===== ЛР 14: сохранение фильтров =====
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
query = searchInput.value;
updateProjects();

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
// ===== ЛР 14: элементы статуса отправки =====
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

// ===== ЛР 14: состояния формы и Promise =====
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

// ===== ЛР 14: асинхронная отправка =====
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

const orderButtons = document.querySelectorAll('.service-order');
orderButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (sending) return;
        serviceSelect.value = button.dataset.service;
        if (serviceSelect.classList.contains('invalid')) {
            validateService();
        }
        hideStatus();
        contactForm.scrollIntoView({behavior: 'smooth', block: 'center'});
        nameInput.focus({preventScroll: true});
    });
});
updateMessageCounter();
//ЛР 14:черновик,JSON,SessionStorage,слайдер
messageInput.value = localStorage.getItem('draft') ?? '';
updateMessageCounter();
messageInput.addEventListener('input', () => {
    localStorage.setItem('draft', messageInput.value);
});
const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);
console.log(typeof projects, typeof jsonProjects);
console.log(projects.length, restoredProjects.length);
const visits = Number(sessionStorage.getItem('visits') ?? 0) + 1;
sessionStorage.setItem('visits', String(visits));
document.querySelector('#visits').textContent = visits;
const slider = document.querySelector('.reviews-slider');
let intervalId = null;
function startSlider() {
    if (intervalId !== null) return;
    intervalId = setInterval(nextSlide, 5000);
}
function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}
slider.addEventListener('mouseenter', stopSlider);
slider.addEventListener('mouseleave', startSlider);
startSlider();