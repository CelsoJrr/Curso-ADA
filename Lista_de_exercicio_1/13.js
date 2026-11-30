function ultimos(lista,quantidade){
    return lista.slice(lista.length - quantidade)
}

const numeros = [1, 2, 3, 4, 5]

console.log(ultimos(numeros, 2));
console.log(ultimos(numeros, 4));
console.log(numeros);
