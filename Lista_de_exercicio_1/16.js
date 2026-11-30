function primeiroRepetido(lista){
    let vistos = []
    for (let i = 0; i < lista.length; i++){
        if (vistos.includes(lista[i])){
            return lista[i]
        }
        vistos.push(lista[i])
    }
    return undefined
}

console.log(primeiroRepetido([3, 5, 2, 5, 3]));
console.log(primeiroRepetido([1, 2, 1, 2]));
console.log(primeiroRepetido([1, 2, 3]));
