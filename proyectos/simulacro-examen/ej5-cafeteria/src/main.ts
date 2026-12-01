// Ejercicio 5 · Pedido de la cafetería
// Pasos 4, 5 y 6: estado, render() y eventos

import {
  createForm,
  createItem,
  createList,
  createSummary,
  createTitle,
  getElement,
} from './components/dom';
import { initialOrder } from './services/orderLines';
import { loadOrderLine, saveOrderLine } from './services/storage';
import './style.css';
import type { AppState } from './types/orderLine';

const app = getElement('#app', HTMLDivElement);

const form = createForm();
const list = createList();
const summary = createSummary();

app.append(createTitle('Pedido'), form, list, summary);

let state: AppState = { orderLines: loadOrderLine() || initialOrder };

function render(): void {
  list.replaceChildren(
    ...state.orderLines.map((orderLine) => createItem(orderLine, onChange, onDelete)),
  );
  const total = state.orderLines.reduce(
    (suma, orderLine) => suma + orderLine.unitPrice * orderLine.quantity,
    0,
  );
  summary.textContent = total ? `Total: ${total.toFixed(2)} €` : 'Pedido vacío';
}

function onChange(id: number, delta: number) {
  state = {
    ...state,
    orderLines: state.orderLines
      .map((orderLine) =>
        orderLine.id === id ? { ...orderLine, quantity: orderLine.quantity + delta } : orderLine,
      )
      .filter((orderLine) => orderLine.quantity > 0),
  };
  saveOrderLine(state.orderLines);
  render();
}

function onDelete(id: number) {
  state = {
    ...state,
    orderLines: state.orderLines.filter((orderLine) => orderLine.id !== id),
  };
  saveOrderLine(state.orderLines);
  render();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const product = String(data.get('name') ?? '').trim();
  const price = Number(data.get('price') ?? '');

  if (product === '' || price <= 0) {
    return;
  }
  const exist = state.orderLines.find((x) => x.product.toLowerCase() === product.toLowerCase());
  if (exist) {
    state = {
      ...state,
      orderLines: state.orderLines.map((orderLine) =>
        orderLine.id === exist.id ? { ...orderLine, quantity: orderLine.quantity + 1 } : orderLine,
      ),
    };
  } else {
    const newId = Math.max(0, ...state.orderLines.map((orderLine) => orderLine.id)) + 1;

    state = {
      ...state,
      orderLines: [...state.orderLines, { id: newId, product, unitPrice: price, quantity: 1 }],
    };
  }
  form.reset();
  saveOrderLine(state.orderLines);
  render();
});

render();
