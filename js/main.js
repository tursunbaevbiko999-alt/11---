import { loadJSON, showState, loadBlog } from './api.js';
import { setProjects } from './projects.js';
import { setServices } from './services.js';
import { setReviews } from './reviews.js';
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
function initVisits() {
const visits = Number(sessionStorage.getItem('visits') ?? 0) + 1;
sessionStorage.setItem('visits', String(visits));
document.querySelector('#visits').textContent = visits;
}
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
async function init() {
    initTheme();
    initFAQ();
    initForm();
    initVisits();
    await Promise.allSettled([reload(), loadBlog()]);
}
init().catch(console.error);
