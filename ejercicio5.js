let pares = 0;
let impares = 0;

for (let i = 1; i <= 10; i++) {
    let numero = parseInt(prompt(`Ingresa el número ${i}:`));
    
    while (isNaN(numero)) {
        numero = parseInt(prompt(`Número inválido. Ingresa el número ${i}:`));
    }
    
    if (numero % 2 === 0) {
        pares++;
    } else {
        impares++;
    }
}

console.log(`Pares: ${pares}, Impares: ${impares}`);
alert(`Resultados:\nNúmeros pares: ${pares}\nNúmeros impares: ${impares}`);
