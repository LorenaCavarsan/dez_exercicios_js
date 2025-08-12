function aplicarDesconto(preco, desconto) {
  const valorComDesconto = preco - (preco * (desconto / 100));
  return valorComDesconto.toFixed(2);
}

// Testes:
console.log(aplicarDesconto(100, 10));  // "90.00"
console.log(aplicarDesconto(59.9, 15)); // "50.92"