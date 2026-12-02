#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas (conforme a imagem js-calculator.png e a issue #2):
 *   - add      (+)  adição (addition)
 *   - subtract (-)  subtração (subtraction)
 *   - multiply (*)  multiplicação (multiplication)
 *   - divide   (/)  divisão (division)
 *
 * Uso:
 *   node src/calculator.js <operação> <a> <b>
 *   node src/calculator.js add 2 3        -> 5
 *   node src/calculator.js divide 10 4    -> 2.5
 *   node src/calculator.js 7 x 6          -> 42  (símbolos também são aceitos)
 */

/** Adição: a + b */
function add(a, b) {
  return a + b;
}

/** Subtração: a - b */
function subtract(a, b) {
  return a - b;
}

/** Multiplicação: a * b */
function multiply(a, b) {
  return a * b;
}

/** Divisão: a / b (lança erro em divisão por zero) */
function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

const operations = { add, subtract, multiply, divide };

// Símbolos e apelidos aceitos para cada operação
const aliases = {
  '+': 'add',
  '-': 'subtract',
  '*': 'multiply',
  x: 'multiply',
  '×': 'multiply',
  '/': 'divide',
  '÷': 'divide',
};

/**
 * Executa uma operação sobre dois números.
 * @param {string} op nome ou símbolo da operação
 * @param {number|string} a primeiro operando
 * @param {number|string} b segundo operando
 * @returns {number}
 */
function calculate(op, a, b) {
  const name = aliases[op] || op;
  const fn = operations[name];
  if (!fn) {
    throw new Error(`Operação inválida: "${op}". Use add, subtract, multiply ou divide.`);
  }
  const x = Number(a);
  const y = Number(b);
  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    throw new Error('Os operandos devem ser números válidos.');
  }
  return fn(x, y);
}

function usage() {
  return [
    'Uso: node src/calculator.js <operação> <a> <b>',
    'Operações: add (+), subtract (-), multiply (*), divide (/)',
    'Exemplo: node src/calculator.js add 2 3',
  ].join('\n');
}

function main(argv) {
  let args = argv;
  // Aceita também a forma "a <símbolo> b"
  if (args.length === 3 && aliases[args[1]]) {
    args = [args[1], args[0], args[2]];
  }
  if (args.length !== 3) {
    console.error(usage());
    process.exit(1);
  }
  try {
    console.log(calculate(...args));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, calculate };
