let carrito = [];
let continuar = true;
let totalParcial = 0;

console.log("=== CARRITO DE COMPRAS ===");

while (continuar) {
    let precio = parseFloat(prompt("Ingresa el precio del producto:"));
    
    while (isNaN(precio) || precio <= 0) {
        precio = parseFloat(prompt("Precio inválido. Ingresa un precio válido:"));
    }
    
    carrito.push(precio);
    totalParcial += precio;
    
    let respuesta = prompt("¿Deseas agregar otro producto? (s/n):").toLowerCase();
    continuar = (respuesta === 's' || respuesta === 'si');
}

console.log(`Total parcial: S/.${totalParcial.toFixed(2)}`);

let descuento = 0;
let mensajeDescuento = "";
let totalFinal = totalParcial;

if (totalParcial > 100) {
    descuento = totalParcial * 0.10;
    mensajeDescuento = "Tiene un descuento del 10%";
    totalFinal = totalParcial - descuento;
} else if (totalParcial >= 50 && totalParcial <= 100) {
    descuento = totalParcial * 0.05;
    mensajeDescuento = "Gana un cupón de descuento del 5%";
    totalFinal = totalParcial - descuento;
} else {
    mensajeDescuento = "No aplica descuento";
}

console.log(`Cantidad de productos: ${carrito.length}`);
console.log(`Total parcial: S/.${totalParcial.toFixed(2)}`);
console.log(mensajeDescuento);
if (descuento > 0) {
    console.log(`Descuento aplicado: S/.${descuento.toFixed(2)}`);
}
console.log(`Total final a pagar: S/.${totalFinal.toFixed(2)}`);

alert(`RESUMEN DE COMPRA:
• Productos: ${carrito.length}
• Total parcial: S/.${totalParcial.toFixed(2)}
• ${mensajeDescuento}
${descuento > 0 ? `• Descuento: S/.${descuento.toFixed(2)}` : ''}
• TOTAL FINAL: S/.${totalFinal.toFixed(2)}`);