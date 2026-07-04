let stock = 11;
const producto = "Estuche";

let cantidad = parseInt(prompt("¿Cuántos estuches deseas comprar?"));
if (stock > 10) {
    console.log("Hay suficiente stock.");
} else if (stock > 0) {
    console.log("Quedan pocas unidades.");
} else {
    console.log("Producto agotado.");
}

// mostrar productos disponibles
for (let i = 1; i <= stock; i++) {
    console.log("Producto " + i);
}

// simulación ventas
while (stock > 0) {
    stock--;
    console.log("Venta realizada. Stock restante: " + stock);
}

console.log("No queda stock.");