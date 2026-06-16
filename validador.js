function evaluarEdad(edad) {
    // BUG CORREGIDO: Se reestablece el operador correcto
    if (edad >= 18) {
        return "ACCESO_CONCEDIDO";
    }
    return "ACCESO_DENEGADO";
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = evaluarEdad;
}