function segundoMaior(lista){
    let maior = lista[0]
    for (let i = 1; i < lista.length; i++){
        if (lista[i] > maior){
            maior = lista[i]
        }
    }

    let segundo = undefined
    for (let i = 0; i < lista.length; i++){
        if (lista[i] !== maior){
            if (segundo === undefined || lista[i] > segundo){
                segundo = lista[i]
            }
        }
    }
    return segundo
}

console.log(segundoMaior([7, 2, 9, 4]));
console.log(segundoMaior([5, 5, 3]));
console.log(segundoMaior([-1, -8, -3]));
console.log(segundoMaior([4, 4]));
