function posicoesDe(lista,valor){
    let posicoes = []
    for (let i = 0; i < lista.length; i++){
        if (lista[i] === valor){
            posicoes.push(i)
        }
    }
    return posicoes
}

console.log(posicoesDe(["M", "G", "P", "G"], "G"));
console.log(posicoesDe(["M", "G", "P", "G"], "P"));
console.log(posicoesDe(["M", "G", "P", "G"], "X"));
