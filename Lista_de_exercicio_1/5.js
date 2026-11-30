function converterTemperatura(valor,escala){
    if (escala === "C"){
        return valor * 9 / 5 + 32
    }else if (escala === "F"){
        return (valor - 32) * 5 / 9
    }else{
        return "Escala inválida"
    }
}

console.log(converterTemperatura(100, "C"));
console.log(converterTemperatura(32, "F"));
console.log(converterTemperatura(0, "C") + 1);
