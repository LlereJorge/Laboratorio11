function esNumeroArmstrong(numero) {
    let digitos = numero.toString();
    let n = digitos.length;
    let suma = 0;
    
    for (let i = 0; i < n; i++) {
        suma += Math.pow(parseInt(digitos[i]), n);
    }
    
    return suma === numero;
}

let numero = parseInt(prompt("Ingresa un número para verificar si es Armstrong:"));

while (isNaN(numero) || numero < 0) {
    numero = parseInt(prompt("Número inválido. Ingresa un número positivo:"));
}

if (esNumeroArmstrong(numero)) {
    console.log(`${numero} ES un número Armstrong`);
    alert(`¡${numero} ES un número Armstrong!`);
} else {
    console.log(`${numero} NO es un número Armstrong`);
    alert(`${numero} NO es un número Armstrong`);
}

console.log("Ejemplos de números Armstrong: 153, 370, 371, 407, 1634");
