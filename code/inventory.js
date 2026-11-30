const catalog = [{name:'keyboard', stock:10}, {name:'mouse', stock:4}, {name:'monitor', stock:0}];

function validateQuantity(raw) {
  if (typeof raw !== 'string' || raw.length < 1 || raw.length > 9 || /[^0-9]/.test(raw)) return null;
  const quantity = Number(raw);
  return quantity > 0 ? quantity : null;
}

function checkStock(product, rawQuantity) {
  const quantity = validateQuantity(rawQuantity);
  if (quantity === null) return 'Invalid quantity';
  const item = catalog.find(item => item.name === product.toLowerCase());
  if (!item) return 'Product not found';
  return quantity <= item.stock ? 'Available' : 'Insufficient stock';
}

if (typeof module !== 'undefined') module.exports = { checkStock };