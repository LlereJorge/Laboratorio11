let edad = parseInt(prompt("Ingresa tu edad:"));

while (isNaN(edad) || edad < 0) {
    edad = parseInt(prompt("Edad inválida. Ingresa tu edad:"));
}

let categoria;
if (edad < 12) {
    categoria = "Niño";
} else if (edad >= 12 && edad <= 17) {
    categoria = "Adolescente";
} else if (edad >= 18 && edad <= 59) {
    categoria = "Adulto";
} else {
    categoria = "Adulto mayor";
}

console.log(`Edad: ${edad} - Categoría: ${categoria}`);
alert(`Con ${edad} años eres: ${categoria}`);
