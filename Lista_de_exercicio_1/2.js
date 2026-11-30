function valorDoFrete(estado,total){
    let valor = 0
    switch (estado) {
        case "SP":
            valor = 10
            break;
        case "RJ":
            valor = 15
            break;
        case "MG":
            valor = 15
            break;
        default:
            valor = 25
            break;
    }
    if (total >= 200){
        return 0
    } else if (total >= 100){
        return valor/2
    }else{
        return valor
    }
    
}

console.log(valorDoFrete("SP", 50));
console.log(valorDoFrete("MG", 99));
console.log(valorDoFrete("RJ", 150));
console.log(valorDoFrete("BA", 250));

