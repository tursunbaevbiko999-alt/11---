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
});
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
let currentIndex = 0; // индекс показанного отзыва: 0, 1 или 2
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
//Параметр это имя переменной в объявлении функции. Это «пустое место», куда потом придёт значение.
//Аргумент это конкретное значение, которое ты передаёшь при вызове функции.
//лабораторная 12 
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
console.log('Проект с id = 999:', missingProject); // undefined
if (missingProject) {
    console.log(missingProject.title);
} else {
    console.log('Проект с таким ID не найден');
}
const hasReact = projects.some(project => project.technologies.includes('React'));
const hasAngular = projects.some(project => project.technologies.includes('Angular'));
console.log('Есть проект с React:', hasReact);       // true
console.log('Есть проект с Angular:', hasAngular);   // false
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
    const byCategory = filterProjects(projects, category);
    const byTechnology = filterByTechnology(byCategory, technology);
    const sorted = sortProjects(byTechnology, sortBy);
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
        updateProjects();
    });
});
techSelect.addEventListener('change', () => {
    technology = techSelect.value;
    limit = 4;
    updateProjects();
});
sortSelect.addEventListener('change', () => {
    sortBy = sortSelect.value;
    limit = 4;  
    updateProjects();
});
showMoreBtn.addEventListener('click', showMore);
// Начальный вызов после подключения событий
updateProjects();