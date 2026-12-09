const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const classes = {};
const count = { textContent: '', classList: { contains: () => true } };
let failure = false;
const context = {
  document: {
    documentElement: { classList: { remove() {} } },
    querySelectorAll: selector => selector === '[data-cart-count]' ? [count] : [],
  },
  HTMLElement: class {},
  customElements: { define: (name, component) => { classes[name] = component; } },
  URL, Intl, Set,
  window: { Shopify: { routes: { root: '/en/' } } },
  FormData: class { get() { return '1'; } },
  fetch: async url => {
    assert.ok(url.startsWith('/en/cart'));
    if (url.endsWith('add.js')) return { ok: !failure, json: async () => failure ? { description: 'Sold out' } : { id: 1 } };
    return { ok: true, json: async () => ({ item_count: 3 }) };
  },
};
vm.runInNewContext(fs.readFileSync('assets/theme.js', 'utf8'), context);

(async () => {
  const product = new classes['product-form']();
  const quantity = { min: '2', max: '9', step: '3', value: '99' };
  product.normalizeQuantity(quantity);
  assert.equal(Number(quantity.value), 8);
  quantity.value = '-5';
  product.normalizeQuantity(quantity);
  assert.equal(Number(quantity.value), 2);
  const status = { textContent: '' };
  const submit = { disabled: false, textContent: '' };
  Object.assign(product, {
    form: {}, submit, idInput: { value: '1' },
    variants: [{ id: 1, available: true }],
    querySelector: () => status,
  });
  const event = { preventDefault() {}, submitter: submit };
  await product.addToBag(event);
  assert.equal(submit.textContent, 'Added to Bag');
  assert.equal(submit.disabled, false);
  assert.equal(count.textContent, 3);
  failure = true;
  await product.addToBag(event);
  assert.equal(status.textContent, 'Sold out');
  assert.equal(submit.textContent, 'Add to Bag');
  assert.equal(count.textContent, 3);
  console.log('PASS: quantity rules, localized cart URLs, success/count update, and rejected cart request.');
})().catch(error => { console.error(error); process.exitCode = 1; });
