function calcularTotal (precoUnitario, quantidade) {
    return precoUnitario * quantidade;
};

function aplicarDesconto (valorTotal) {
    if (valorTotal > 100) {
        return valorTotal - (valorTotal * 0.1);
    } else {
        return valorTotal;
    };
};