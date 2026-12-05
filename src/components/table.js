import {cloneTemplate} from "../lib/utils.js";

/**
 * Инициализирует таблицу и вызывает коллбэк при любых изменениях и нажатиях на кнопки
 *
 * @param {Object} settings
 * @param {(action: HTMLButtonElement | undefined) => void} onAction
 * @returns {{container: Node, elements: *, render: render}}
 */
export function initTable(settings, onAction) {
    const {tableTemplate, rowTemplate, before, after} = settings;
    const root = cloneTemplate(tableTemplate);

    // @todo: #1.2 —  вывести дополнительные шаблоны до и после таблицы

    // @todo: #1.3 —  обработать события и вызвать onAction()

    const render = (data) => {
        // @todo: #1.1 — преобразовать данные в массив строк на основе шаблона rowTemplate
        const nextRows = data.map( (item) => {
            // return console.log(data[i])
            const row = cloneTemplate(rowTemplate)
            const elements = row.elements
            // elements.date.textContent = item.date
            // elements.customer.textContent = item.customer
            // elements.seller.textContent = item.seller
            // elements.total.textContent = item.total
            Object.keys(item).forEach(key => {
                const el = elements[key]
                if (key in elements) {
                    if (el.tagName === "INPUT" || el.tagName === "SELECT"){
                        el.value = item[key]
                    } else { el.textContent = item[key] }
                }
            })
            const container = row.container
            return container;
        });
        root.elements.rows.replaceChildren(...nextRows);
    }

    return {...root, render};
}