import test from 'node:test'; //Modulo nativo de node js    
import assert from 'node:assert';
import Calculadora from "../../src/utils/calculadora.js";

test('Calculadora.sumar debe retornar la suma de dos números', () => {
    // 1. ARRANGE
    const calculadora = new Calculadora();
    const x = 2;
    const y = 3;
    const esperado = 5;

    // 2. ACT
    const resultado = calculadora.sumar(x, y);

    // 3. ASSERT
    assert.strictEqual(resultado, esperado, 'La suma de 2 + 3 debería ser 5');
});