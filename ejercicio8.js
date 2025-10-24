function esPrimo(numero) {
    if (numero <= 1) return false;
    if (numero === 2) return true;
    if (numero % 2 === 0) return false;
    
    for (let i = 3; i <= Math.sqrt(numero); i += 2) {
        if (numero % i === 0) return false;
    }
    return true;
}

let limite = parseInt(prompt("Ingresa un número límite para buscar primos:"));

while (isNaN(limite) || limite < 1) {
    limite = parseInt(prompt("Número inválido. Ingresa un número mayor a 0:"));
}

let primos = [];
for (let i = 2; i <= limite; i++) {
    if (esPrimo(i)) {
        primos.push(i);
    }
}

console.log(`Números primos entre 1 y ${limite}: ${primos.join(', ')}`);
alert(`Números primos entre 1 y ${limite}:\n${primos.join(', ')}`);
