import Calculadora  from "./src/utils/calculadora.js";  
const calculadora = new Calculadora();

const resultado = calculadora.sumar(5, 3);
console.log(`El resultado de la suma es: ${resultado}`);