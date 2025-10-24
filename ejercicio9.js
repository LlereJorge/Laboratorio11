let N = parseInt(prompt("Ingresa el valor de N:"));

while (isNaN(N) || N < 1) {
    N = parseInt(prompt("Número inválido. Ingresa un número mayor a 0:"));
}

let suma = 0;
for (let i = 1; i <= N; i++) {
    if (i % 5 !== 0) {
        suma += i;
    }
}

console.log(`La suma de 1 a ${N} (omitiendo múltiplos de 5) es: ${suma}`);
alert(`La suma de los números del 1 al ${N} (omitiendo múltiplos de 5) es: ${suma}`);
