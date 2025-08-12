function calcularIMC(peso, altura) {
  const imc = peso / (altura * altura);
  return imc.toFixed(1); // retorna como string com 1 casa decimal
}

// Testes:
console.log(calcularIMC(70, 1.75)); // "22.9"
console.log(calcularIMC(90, 1.8));  // "27.8"