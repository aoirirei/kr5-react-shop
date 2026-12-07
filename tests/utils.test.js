// проверяет фильтрацию, сортировку, корзину и валидацию.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {getPreparedProducts, cartTotal, addItem} from '../src/utils/productUtils.js';
import {emptyForm, validateOrderForm} from '../src/utils/formValidation.js';
const products = [
  {id: 1, title: 'Чайник', category: 'kitchen', price: 100, isAvailable: true},
  {id: 2, title: 'Лампа', category: 'home', price: 200, isAvailable: false},
];
test('Поиск и фильтрация', () => {
  assert.deepEqual(getPreparedProducts(products, 'ЧАЙ', 'kitchen', 'default'), [products[0]]);
  assert.equal(getPreparedProducts(products, 'нет', 'all', 'default').length, 0);
});
test('Сортировка без изменения массива', () => {
  assert.equal(getPreparedProducts(products, '', 'all', 'price-desc')[0].id, 2);
  assert.equal(products[0].id, 1);
});
test('Корзина и скидка', () => {
  let cart = addItem([], products[0]);
  cart = addItem(cart, products[0]);
  assert.equal(cart[0].quantity, 2);
  assert.equal(addItem(cart, products[1]), cart);
  assert.deepEqual(cartTotal(cart, 'HOME10'), {subtotal: 200, discount: 20, total: 180});
});
test('Валидация', () => {
  assert.ok(validateOrderForm(emptyForm).consent);
  assert.ok(validateOrderForm({...emptyForm, email: 'bad'}).email);
  assert.deepEqual(
    validateOrderForm({
      name: 'Анна',
      email: 'test@example.com',
      phone: '+7 999 123 45 67',
      subject: 'Чайник',
      comment: '',
      consent: true,
    }),
    {},
  );
});
