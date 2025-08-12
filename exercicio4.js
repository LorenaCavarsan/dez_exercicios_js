function sortearNumero(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Teste:
console.log(sortearNumero(1, 100)); // Ex: 42 (entre 1 e 100, inclusive)