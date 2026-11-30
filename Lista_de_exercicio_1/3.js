function somaDosMultiplos(limite){
    let soma = 0
    for (let i = 1; i < limite; i++){
        if (i % 3 === 0 || i % 5 === 0){
            soma = soma + i
        }
    }
    return soma
}

console.log(somaDosMultiplos(10));
console.log(somaDosMultiplos(16));
console.log(somaDosMultiplos(3));
