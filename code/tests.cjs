const test = require('node:test');
const assert = require('node:assert/strict');
const { checkStock } = require('./inventory.js');
const cases = require('../test-cases.json');
for (const c of cases) {
  test(`${c.id} ${c.description}`, () => {
    for (let i = 0; i < (c.repeat || 1); i++) {
      assert.equal(checkStock(c.product, c.quantity), c.expected);
    }
  });
}
