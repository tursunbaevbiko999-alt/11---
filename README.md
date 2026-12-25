# Growing Landing

Адаптивный сайт-портфолио веб-разработчика. Лабораторная работа № 15: Fetch API, JSON и GitHub Pages.

**Автор:** Турсунбаев Билал, группа ПИ-4-2026

**Сайт:** https://tursunbaevbiko999-alt.github.io/11---/

![Проекты](img/screenshot.png)

## Технологии

- HTML5, CSS3, Vanilla JavaScript
- Fetch API, LocalStorage, SessionStorage
- JSONPlaceholder (учебный REST API)

## Функционал

- Светлая и тёмная тема, FAQ, слайдер отзывов
- Поиск, фильтры, сортировка и избранное в портфолио
- Форма с проверкой и имитацией отправки
- Загрузка проектов, услуг и отзывов из JSON с состояниями и повтором
- Blog: авторы, поиск, фильтр, «Показать ещё», комментарии

## Структура

```
index.html
css/st.css
js/js.js
data/projects.json, services.json, reviews.json
img/
```

## Запуск

1. Откройте папку проекта в VS Code.
2. Установите расширение Live Server.
3. Нажмите правой кнопкой на `index.html` → Open with Live Server.

Открывать файл двойным кликом нельзя: `fetch` не загрузит JSON.

## Проверка HTTP-методов

Откройте Console (F12) и выполните `demo()`. JSONPlaceholder только имитирует изменения и не сохраняет их.