const evaluarEdad = require('./validador.js');

console.log("Iniciando pruebas unitarias...");

// Prueba 1: Verificar que rechaza a un menor
if (evaluarEdad(15) !== "ACCESO_DENEGADO") {
    console.error("FALLO: El sistema otorgó acceso a un menor de edad.");
    process.exit(1);
}

// Prueba 2: Verificar el límite crítico exacto (Aquí va a saltar el error)
if (evaluarEdad(18) !== "ACCESO_CONCEDIDO") {
    console.error("FALLO CRÍTICO: El sistema rechazó a un usuario con la edad exacta de 18 años.");
    process.exit(1);
}

console.log("¡Todas las pruebas pasaron con éxito!");
process.exit(0);