function calcularEstadisticas() {
    let cantidad = parseInt(prompt("¿Cuántas notas deseas ingresar?"));
    
    while (isNaN(cantidad) || cantidad <= 0) {
        cantidad = parseInt(prompt("Cantidad inválida. Ingresa un número mayor a 0:"));
    }
    
    let notas = [];
    let suma = 0;
    
    for (let i = 0; i < cantidad; i++) {
        let nota = parseFloat(prompt(`Ingresa la nota ${i + 1} (0-20):`));
        
        while (isNaN(nota) || nota < 0 || nota > 20) {
            nota = parseFloat(prompt(`Nota inválida. Ingresa la nota ${i + 1} (0-20):`));
        }
        
        notas.push(nota);
        suma += nota;
    }
    
    let promedio = suma / cantidad;
    let maximo = Math.max(...notas);
    let minimo = Math.min(...notas);
    
    let pares = 0;
    let impares = 0;
    let arribaPromedio = 0;
    
    for (let nota of notas) {
        if (nota % 2 === 0) pares++;
        else impares++;
        
        if (nota > promedio) arribaPromedio++;
    }
    
    let resultado = `ESTADÍSTICAS DE ${cantidad} NOTAS:
    • Promedio: ${promedio.toFixed(2)}
    • Nota máxima: ${maximo}
    • Nota mínima: ${minimo}
    • Notas pares: ${pares}
    • Notas impares: ${impares}
    • Notas arriba del promedio: ${arribaPromedio}`;
    
    console.log(resultado);
    alert(resultado);
}

function contarParesImparesRango() {
    let inicio = parseInt(prompt("Ingresa el inicio del rango:"));
    let fin = parseInt(prompt("Ingresa el fin del rango:"));
    
    while (isNaN(inicio) || isNaN(fin) || inicio > fin) {
        alert("Rango inválido. El inicio debe ser menor o igual al fin.");
        inicio = parseInt(prompt("Ingresa el inicio del rango:"));
        fin = parseInt(prompt("Ingresa el fin del rango:"));
    }
    
    let pares = 0;
    let impares = 0;
    
    for (let i = inicio; i <= fin; i++) {
        if (i % 2 === 0) pares++;
        else impares++;
    }
    
    let resultado = `En el rango ${inicio}-${fin}:
    • Números pares: ${pares}
    • Números impares: ${impares}`;
    
    console.log(resultado);
    alert(resultado);
}

function generarTablaMultiplicar() {
    let numero = parseInt(prompt("Ingresa un número para generar su tabla:"));
    
    while (isNaN(numero)) {
        numero = parseInt(prompt("Número inválido. Ingresa un número:"));
    }
    
    let tabla = `Tabla de multiplicar del ${numero}:\n`;
    for (let i = 1; i <= 12; i++) {
        tabla += `${numero} x ${i} = ${numero * i}\n`;
    }
    
    console.log(tabla);
    alert(tabla);
}

let opcion;
do {
    opcion = prompt(`MENÚ PRINCIPAL:
    1. Calcular estadísticas de N notas
    2. Contar números pares e impares en un rango
    3. Generar tabla de multiplicar
    4. Salir
    
    Ingresa tu opción (1-4):`);

    switch (opcion) {
        case "1":
            calcularEstadisticas();
            break;
        case "2":
            contarParesImparesRango();
            break;
        case "3":
            generarTablaMultiplicar();
            break;
        case "4":
            alert("¡Hasta pronto!");
            break;
        default:
            alert("Opción inválida. Por favor, ingresa 1, 2, 3 o 4.");
    }
} while (opcion !== "4");
