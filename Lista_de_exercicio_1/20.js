function meuFilter(lista,teste){
    let resultado = []
    for (let i = 0; i < lista.length; i++){
        if (teste(lista[i])){
            resultado.push(lista[i])
        }
    }
    return resultado
}

function meuMap(lista,transformar){
    let resultado = []
    for (let i = 0; i < lista.length; i++){
        resultado.push(transformar(lista[i]))
    }
    return resultado
}

console.log(meuFilter([1, 2, 3, 4], (n) => n > 2));
console.log(meuMap([1, 2, 3], (n) => n * 2));

const cafes = ["M", "G", "P", "G"]

const grandes = meuFilter(cafes, (cafe) => cafe === "G")
const precos = meuMap(grandes, (cafe) => 10)
const total = precos.reduce((soma, preco) => soma + preco, 0)

console.log(total);
