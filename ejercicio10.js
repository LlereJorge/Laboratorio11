let opcion;
const PI = 3.1416;

do {
    opcion = prompt(`MENÚ DE OPCIONES:
    1. Calcular área del círculo
    2. Calcular área del rectángulo
    3. Salir
    
    Ingresa tu opción (1-3):`);

    switch (opcion) {
        case "1":
            let radio = parseFloat(prompt("Ingresa el radio del círculo:"));
            while (isNaN(radio) || radio <= 0) {
                radio = parseFloat(prompt("Radio inválido. Ingresa el radio del círculo:"));
            }
            let areaCirculo = PI * radio * radio;
            alert(`El área del círculo con radio ${radio} es: ${areaCirculo.toFixed(2)}`);
            break;
            
        case "2":
            let base = parseFloat(prompt("Ingresa la base del rectángulo:"));
            while (isNaN(base) || base <= 0) {
                base = parseFloat(prompt("Base inválida. Ingresa la base del rectángulo:"));
            }
            
            let altura = parseFloat(prompt("Ingresa la altura del rectángulo:"));
            while (isNaN(altura) || altura <= 0) {
                altura = parseFloat(prompt("Altura inválida. Ingresa la altura del rectángulo:"));
            }
            
            let areaRectangulo = base * altura;
            alert(`El área del rectángulo con base ${base} y altura ${altura} es: ${areaRectangulo.toFixed(2)}`);
            break;
            
        case "3":
            alert("¡Hasta pronto!");
            break;
            
        default:
            alert("Opción inválida. Por favor, ingresa 1, 2 o 3.");
    }
} while (opcion !== "3");
