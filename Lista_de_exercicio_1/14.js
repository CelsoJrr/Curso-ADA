function girar(lista,passos){
    let inicio = lista.slice(0, passos)
    let fim = lista.slice(passos)
    return fim.concat(inicio)
}

const numeros = [1, 2, 3, 4, 5]

console.log(girar(numeros, 2));
console.log(girar(numeros, 4));

const copia = girar(numeros, 0)
copia.push(99)
console.log(numeros);
