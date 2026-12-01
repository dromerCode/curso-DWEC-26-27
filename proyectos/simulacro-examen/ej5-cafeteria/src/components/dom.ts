import type { OrderLine } from '../types/orderLine';

export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error(`No se encuentra ${selector} o no es del tipo correcto`);
  }
  return element;
}

export function createTitle(text: string): HTMLHeadingElement {
  const element = document.createElement('h1');
  element.textContent = text;
  return element;
}

export function createList(): HTMLUListElement {
  const element = document.createElement('ul');
  return element;
}

export function createSummary(): HTMLParagraphElement {
  const element = document.createElement('p');
  return element;
}

export function createForm(): HTMLFormElement {
  const element = document.createElement('form');
  const nameInput = document.createElement('input');
  nameInput.name = 'name';
  nameInput.placeholder = 'Nombre del Producto:';
  const priceInput = document.createElement('input');
  priceInput.name = 'price';
  priceInput.type = 'number';
  priceInput.step = '0.01';
  priceInput.placeholder = 'Precio unitario:';
  const btnSubmit = document.createElement('button');
  btnSubmit.type = 'submit';
  btnSubmit.textContent = 'Aceptar';
  element.append(nameInput, priceInput, btnSubmit);
  return element;
}

export function createItem(
  orderLine: OrderLine,
  onChange: (id: number, delta: number) => void,
  onDelete: (id: number) => void,
): HTMLLIElement {
  const element = document.createElement('li');
  const text = document.createElement('p');
  text.textContent = `${orderLine.product} · ${orderLine.quantity} x ${orderLine.unitPrice.toFixed(2)} € = ${(orderLine.quantity * orderLine.unitPrice).toFixed(2)} €`;
  const btnChangePlus = document.createElement('button');
  btnChangePlus.textContent = '+';
  btnChangePlus.addEventListener('click', () => onChange(orderLine.id, 1));
  const btnChangeMinus = document.createElement('button');
  btnChangeMinus.textContent = '-';
  btnChangeMinus.addEventListener('click', () => onChange(orderLine.id, -1));
  const btnDelete = document.createElement('button');
  btnDelete.textContent = 'Quitar';
  btnDelete.addEventListener('click', () => onDelete(orderLine.id));
  element.append(text, btnChangeMinus, btnChangePlus, btnDelete);
  return element;
}
