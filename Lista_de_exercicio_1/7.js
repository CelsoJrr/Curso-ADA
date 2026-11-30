function iniciais(nomeCompleto){
    let partes = nomeCompleto.split(" ")
    let letras = ""
    for (let i = 0; i < partes.length; i++){
        letras = letras + partes[i][0]
    }
    return letras
}

console.log(iniciais("Ana Maria Souza"));
console.log(iniciais("Caio Lima"));
console.log(iniciais("Bia"));
