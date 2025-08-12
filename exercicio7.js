function limparCPF(cpf) {
  return cpf.replace(/\D/g, '');
}

// Testes:
console.log(limparCPF("123.456.789-00")); // "12345678900"
console.log(limparCPF("987.654.321-99")); // "98765432199"