function posicaoDe(lista,alvo){
    for(let i = 0; i <= lista.length; i++){
        if (lista[i] == alvo){
            return i
        }
    }
    return -1
}



const cafes = ["Mocha", "Espresso", "Cappuccino", "Latte"];

console.log(posicaoDe(cafes, "Cappuccino"));
console.log(posicaoDe(cafes, "Chá") );

