function calcularIdade(dataNascimento) {
    
    const hoje = new Date()
    const nascimento = new Date(dataNascimento)

    let idade = hoje.getFullYear() - nascimento.getFullYear()

    // Verifica se a data de aniversário já ocorreu neste ano
    const mesAtual = hoje.getMonth();
    const diaAtual = hoje.getDate();

    const mesNascimento = nascimento.getMonth();
    const diaNascimento = nascimento.getDate();

    if (
        mesAtual < mesNascimento ||
        (mesAtual === mesNascimento && diaAtual < diaNascimento)
    ) {
        idade--;  //diminui 1
    }

    return idade;
}

    console.log(calcularIdade('2008-01-23')); // Deve exibir a idade