function mascararEmail(email){
    let partes = email.split("@")
    let usuario = partes[0]
    let dominio = partes[1]

    if (usuario.length <= 2){
        return email
    }

    let mascarado = usuario[0]
    for (let i = 1; i < usuario.length - 1; i++){
        mascarado = mascarado + "*"
    }
    mascarado = mascarado + usuario[usuario.length - 1]

    return mascarado + "@" + dominio
}

console.log(mascararEmail("ana.souza@email.com"));
console.log(mascararEmail("caio@ada.tech"));
console.log(mascararEmail("eu@email.com"));
