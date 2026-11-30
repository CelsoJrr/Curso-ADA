function classificarNota(nota) {
    if (nota < 0  ||  nota > 10){
        return "Nota Inválida"
    }else if (nota >= 7) {
        return "Aprovado"
    }else if (nota >= 5) {
        return "Recuperação"
    }else{
        return "Reprovado"
    }
}

console.log(classificarNota(8.5));
console.log(classificarNota(5));
console.log(classificarNota(4.9));
console.log(classificarNota(11));
