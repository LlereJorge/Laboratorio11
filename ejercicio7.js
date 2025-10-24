let monto = parseInt(prompt("Ingresa el monto a retirar:"));

while (isNaN(monto) || monto <= 0 || monto % 10 !== 0) {
    monto = parseInt(prompt("Monto inválido. Ingresa un monto múltiplo de 10:"));
}

let billetes100 = 0;
let billetes50 = 0;
let billetes20 = 0;
let billetes10 = 0;
let montoRestante = monto;

billetes100 = Math.floor(montoRestante / 100);
montoRestante = montoRestante % 100;

billetes50 = Math.floor(montoRestante / 50);
montoRestante = montoRestante % 50;

billetes20 = Math.floor(montoRestante / 20);
montoRestante = montoRestante % 20;

billetes10 = Math.floor(montoRestante / 10);

console.log(`Monto a retirar: S/.${monto}`);
console.log(`Billetes de 100: ${billetes100}`);
console.log(`Billetes de 50: ${billetes50}`);
console.log(`Billetes de 20: ${billetes20}`);
console.log(`Billetes de 10: ${billetes10}`);

alert(`Desglose de billetes para S/.${monto}:
• Billetes de 100: ${billetes100}
• Billetes de 50: ${billetes50}
• Billetes de 20: ${billetes20}
• Billetes de 10: ${billetes10}`);
