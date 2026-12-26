export async function requestJSON(url, options) {
    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error('HTTP ' + response.status);
    }
    return response.json();
}
export function loadJSON(file) {
    return requestJSON('./data/' + file);
}
const messages = { loading: 'Загрузка…', empty: 'Пока ничего нет', error: 'Ошибка загрузки' };
export function showState(name, state, details = '') {
    const status = document.querySelector(`#${name}-status`);
    status.hidden = state === 'success';
    status.textContent = state === 'success' ? '' : messages[state] + (details && ': ' + details);
    document.querySelector(`#${name}-retry`).hidden = state !== 'error';
    document.querySelector(`#${name}-content`).hidden = state !== 'success';
}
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
export async function loadBlog() {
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
export async function demo() {
    const base = 'https://jsonplaceholder.typicode.com/posts';
    const headers = { 'Content-Type': 'application/json' };
    const post = { title: 'Demo', body: 'Text', userId: 1 };
    console.log('GET', await requestJSON(base + '/1'));
    for (const method of ['POST', 'PUT', 'PATCH']) {
        const url = method === 'POST' ? base : base + '/1';
        const body = method === 'PATCH' ? { title: 'New' } : post;
        console.log(method, await requestJSON(url, { method, headers, body: JSON.stringify(body) }));
    }
    console.log('DELETE', await requestJSON(base + '/1', { method: 'DELETE' }));
}
