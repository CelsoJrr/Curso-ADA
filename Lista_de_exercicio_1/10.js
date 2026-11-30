function ehBissexto(ano){
    return (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0
}

function diasNoMes(mes,ano){
    switch (mes) {
        case 2:
            if (ehBissexto(ano)){
                return 29
            }else{
                return 28
            }
        case 4:
            return 30
        case 6:
            return 30
        case 9:
            return 30
        case 11:
            return 30
        default:
            return 31
    }
}

function dataValida(dia,mes,ano){
    if (mes < 1 || mes > 12){
        return false
    }
    return dia >= 1 && dia <= diasNoMes(mes, ano)
}

console.log(ehBissexto(2024));
console.log(ehBissexto(1900));
console.log(diasNoMes(2, 2024));
console.log(dataValida(29, 2, 2023));
console.log(dataValida(31, 4, 2025));
console.log(dataValida(31, 12, 2025));
console.log(dataValida(10, 13, 2025));
