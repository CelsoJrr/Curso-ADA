function precoDoCafe(tamanho){
    if (tamanho === "P"){
        return 6
    }else if (tamanho === "M"){
        return 8
    }else{
        return 10
    }
}

const pedidos = ["M:2", "G:1", "P:3", "G:2", "X:1"]

const separados = pedidos.map((pedido) => pedido.split(":"))

const validos = separados.filter((pedido) => pedido[0] === "P" || pedido[0] === "M" || pedido[0] === "G")

const valores = validos.map((pedido) => precoDoCafe(pedido[0]) * Number(pedido[1]))

const quantidades = validos.map((pedido) => Number(pedido[1]))

const faturamento = valores.reduce((total, valor) => total + valor, 0)

const cafesVendidos = quantidades.reduce((total, quantidade) => total + quantidade, 0)

const maiorPedido = valores.reduce((maior, valor) => {
    if (valor > maior){
        return valor
    }else{
        return maior
    }
}, 0)

console.log(faturamento);
console.log(cafesVendidos);
console.log(maiorPedido);
