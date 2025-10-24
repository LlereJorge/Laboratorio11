let carrito = [];
let continuar = true;
let totalParcial = 0;

let presupuesto = parseFloat(prompt("Ingresa tu presupuesto disponible:"));

while (isNaN(presupuesto) || presupuesto <= 0) {
    presupuesto = parseFloat(prompt("Presupuesto inválido. Ingresa un monto válido:"));
}

console.log("=== CARRITO DE COMPRAS CON PRESUPUESTO ===");
console.log(`Presupuesto inicial: S/.${presupuesto.toFixed(2)}`);

while (continuar) {
    let precio = parseFloat(prompt("Ingresa el precio del producto:"));
    
    while (isNaN(precio) || precio <= 0) {
        precio = parseFloat(prompt("Precio inválido. Ingresa un precio válido:"));
    }
    
    if (totalParcial + precio > presupuesto) {
        alert(`¡No puedes agregar este producto!\nPresupuesto: S/.${presupuesto.toFixed(2)}\nTotal actual: S/.${totalParcial.toFixed(2)}\nProducto rechazado: S/.${precio.toFixed(2)}`);
        console.log(`Producto rechazado - Precio: S/.${precio.toFixed(2)} (supera presupuesto)`);
        break;
    }
    
    carrito.push(precio);
    totalParcial += precio;
    
    console.log(`Producto agregado: S/.${precio.toFixed(2)} - Total actual: S/.${totalParcial.toFixed(2)}`);
    
    let respuesta = prompt(`¿Deseas agregar otro producto? (s/n)\nTotal actual: S/.${totalParcial.toFixed(2)}\nPresupuesto: S/.${presupuesto.toFixed(2)}`).toLowerCase();
    continuar = (respuesta === 's' || respuesta === 'si');
}

console.log(`Total final del carrito: S/.${totalParcial.toFixed(2)}`);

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

console.log(`=== RESUMEN FINAL ===`);
console.log(`Presupuesto inicial: S/.${presupuesto.toFixed(2)}`);
console.log(`Productos en carrito: ${carrito.length}`);
console.log(`Total parcial: S/.${totalParcial.toFixed(2)}`);
console.log(mensajeDescuento);
if (descuento > 0) {
    console.log(`Descuento aplicado: S/.${descuento.toFixed(2)}`);
}
console.log(`Total final a pagar: S/.${totalFinal.toFixed(2)}`);
console.log(`Presupuesto restante: S/.${(presupuesto - totalFinal).toFixed(2)}`);

alert(`RESUMEN DE COMPRA:
• Presupuesto: S/.${presupuesto.toFixed(2)}
• Productos: ${carrito.length}
• Total parcial: S/.${totalParcial.toFixed(2)}
• ${mensajeDescuento}
${descuento > 0 ? `• Descuento: S/.${descuento.toFixed(2)}` : ''}
• TOTAL FINAL: S/.${totalFinal.toFixed(2)}
• PRESUPUESTO RESTANTE: S/.${(presupuesto - totalFinal).toFixed(2)}`);