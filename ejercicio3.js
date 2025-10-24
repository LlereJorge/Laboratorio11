let suma = 0;
let notasValidas = 0;

for (let i = 1; i <= 5; i++) {
    let nota = parseFloat(prompt(`Ingresa la nota ${i} (0-20):`));
    
    while (nota < 0 || nota > 20 || isNaN(nota)) {
        nota = parseFloat(prompt(`Nota inválida. Ingresa la nota ${i} (0-20):`));
    }
    
    suma += nota;
    notasValidas++;
}

let promedio = suma / notasValidas;
console.log(`El promedio es: ${promedio.toFixed(2)}`);
alert(`El promedio de las ${notasValidas} notas es: ${promedio.toFixed(2)}`);
