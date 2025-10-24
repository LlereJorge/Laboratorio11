let numero = parseInt(prompt("Ingresa un número para generar su tabla de multiplicar:"));

while (isNaN(numero)) {
    numero = parseInt(prompt("Número inválido. Ingresa un número:"));
}

console.log(`Tabla de multiplicar del ${numero}:`);
for (let i = 1; i <= 12; i++) {
    let resultado = numero * i;
    console.log(`${numero} x ${i} = ${resultado}`);
}

let tabla = `Tabla del ${numero}:\n`;
for (let i = 1; i <= 12; i++) {
    tabla += `${numero} x ${i} = ${numero * i}\n`;
}
alert(tabla);
