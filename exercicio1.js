function formatarDataAtual() {

    const data = new Date()
    const dia = data.getDate()
    const mes = data.getMonth() + 1
    const ano = data.getFullYear()

    return `${dia}/ ${mes}/ ${ano}`   //o dolar com chave é para usar um valor do js dentro da string

    //mesma coisa que fazer: dia "/" + mes "/" + ano 
}
console.log(formatarDataAtual());  // Deve exibir a data atual em modelo dd/mm/aaaa
