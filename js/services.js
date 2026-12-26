const list = document.querySelector('#services-list');
function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
}
export function setServices(services) {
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
