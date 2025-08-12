function ehFimDeSemana(data) {
  const diaDaSemana = new Date(data).getDay();
  return diaDaSemana === 0 || diaDaSemana === 6;
}

// Exemplos de uso
console.log(ehFimDeSemana('2025-08-09')); // true (sábado)
console.log(ehFimDeSemana('2025-08-10')); // true (domingo)
console.log(ehFimDeSemana('2025-08-11')); // false (segunda-feira)
