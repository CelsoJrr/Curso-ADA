// a) O programa imprime 0. O "let total" dentro da função cria uma nova variável,
// que só existe lá dentro. A soma é feita nela e se perde quando a função termina,
// então o "total" de fora nunca muda.

// b)
function somarItem(total,preco){
    return total + preco
}

// c)
let total = 0
total = somarItem(total, 10)
total = somarItem(total, 5)

console.log(total);
