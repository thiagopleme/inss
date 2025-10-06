function idadeContribuicao(){
    let idade = prompt("Insira sua idade:");
    let contribuicao = prompt("Insira sua contribuição (em anos)");

    // Converter para números
    idade = Number(idade)
    contribuicao = Number(contribuicao)

    // Verifica se o usuário digitou valores válidos
    if (isNaN(idade) || isNaN(contribuicao) || idade <= 0 || contribuicao < 0) {
        alert("Por favor, insira valores válidos.");
        return;
        }

    if (idade >= 65 || contribuicao >=30){
        document.getElementById("resultado").innerText = 
        "Você pode se aposentar!"
    }
    else{
        document.getElementById("resultado").innerText = 
        "Você ainda não pode se aposentar!"
    }
}