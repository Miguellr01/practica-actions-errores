function evaluarEdad(edad) {
    // ERROR INTENCIONAL: Se cambió >= por > (dejará fuera a los de 18 exactos)
    if (edad > 18) {
        return "ACCESO_CONCEDIDO";
    }
    return "ACCESO_DENEGADO";
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = evaluarEdad;
}