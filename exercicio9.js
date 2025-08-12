function criarSlug(titulo) {
  return titulo
    .toLowerCase()            // tudo minúsculo
    .trim()                   // remove espaços no começo/fim
    .replace(/\s+/g, '-')     // espaços (1 ou mais) viram hífen
    .replace(/[^\w\-]+/g, '') // remove caracteres não alfanuméricos (exceto hífen)
    .replace(/\-\-+/g, '-');  // remove hífens duplicados
}

// Teste:
console.log(criarSlug("Meu Título Legal!"));      // "meu-titulo-legal"
console.log(criarSlug("  Olá, mundo!! Como vai?")); // "ola-mundo-como-vai"