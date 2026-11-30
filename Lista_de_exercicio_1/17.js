function acimaDaMedia(notas){
    let soma = 0
    for (let i = 0; i < notas.length; i++){
        soma = soma + notas[i]
    }
    let media = soma / notas.length

    let quantidade = 0
    for (let i = 0; i < notas.length; i++){
        if (notas[i] > media){
            quantidade++
        }
    }
    return quantidade
}

console.log(acimaDaMedia([6, 8, 4, 10]));
console.log(acimaDaMedia([5, 5, 5]));
console.log(acimaDaMedia([1, 9]));
