// src/utils/Calculadora.js
export default class Calculadora {
    sumar(x, y) {
        // validacion por tipo de dato
        if (typeof x !== 'number' || typeof y !== 'number') {
            return 0;
        }
        return x + y;
    }
}