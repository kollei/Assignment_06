document.getElementById('checker').addEventListener('submit', event => {
  event.preventDefault();
  const product = document.getElementById('product').value;
  const quantity = document.getElementById('quantity').value;
  document.getElementById('result').textContent = checkStock(product, quantity);
});
