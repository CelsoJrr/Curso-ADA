function sortearNumero(limite){
    return Math.floor(Math.random() * (limite + 1))
}

function darDica(palpite,secreto){
    if (secreto < palpite){
        return "O número secreto é menor"
    }else{
        return "O número secreto é maior"
    }
}

function jogar(){
    let limite = Number(prompt("Escolha o número limite:"))
    if (isNaN(limite) || limite < 1){
        alert("Limite inválido. Atualize a página.")
        return
    }

    let secreto = sortearNumero(limite)
    let tentativas = 0
    let palpite

    while (palpite !== secreto){
        let texto = prompt("Dê um palpite:")
        if (texto === null){
            return
        }

        palpite = Number(texto)
        if (texto === "" || isNaN(palpite)){
            alert("Digite um número")
        }else{
            tentativas++
            if (palpite !== secreto){
                alert(darDica(palpite, secreto))
            }
        }
    }

    alert("Acertou em " + tentativas + " tentativas!")
}

jogar()
