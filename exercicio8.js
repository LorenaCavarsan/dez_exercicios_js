function extrairDominio(email) {
  return email.split('@')[1];
}

// Testes:
console.log(extrairDominio("usuario@dominio.com"));     // "dominio.com"
console.log(extrairDominio("exemplo123@empresa.org.br"));// "empresa.org.br"