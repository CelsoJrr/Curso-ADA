function passosAteUm(n){
    let passos = 0
    while (n !== 1){
        if (n % 2 === 0){
            n = n / 2
        }else{
            n = n * 3 + 1
        }
        passos++
    }
    return passos
}

console.log(passosAteUm(6));
console.log(passosAteUm(1));
console.log(passosAteUm(27));
