function inserirOrdenado(lista,numero){
    let posicao = 0
    while (posicao < lista.length && lista[posicao] < numero){
        posicao++
    }
    lista.splice(posicao, 0, numero)
}

const lista = [1, 3, 5, 8]

inserirOrdenado(lista, 4)
console.log(lista);

inserirOrdenado(lista, 9)
console.log(lista);

inserirOrdenado(lista, 0)
console.log(lista);
