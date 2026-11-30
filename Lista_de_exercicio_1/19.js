const notas = [6, 8, 4, 10, 5]

const aprovadas = notas.filter((nota) => nota >= 6)

const comExtra = notas.map((nota) => {
    if (nota + 1 > 10){
        return 10
    }else{
        return nota + 1
    }
})

const soma = notas.reduce((total, nota) => total + nota, 0)
const media = soma / notas.length

console.log(aprovadas);
console.log(comExtra);
console.log(media);
console.log(notas);
