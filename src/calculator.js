#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas (conforme a imagem js-calculator.png e a issue #2):
 *   - add      (+)  adição (addition)
 *   - subtract (-)  subtração (subtraction)
 *   - multiply (*)  multiplicação (multiplication)
 *   - divide   (/)  divisão (division)
 *   - modulo   (%)  resto da divisão (modulo)            [issue #3]
 *   - power    (^)  potenciação (exponentiation)         [issue #3]
 *   - sqrt          raiz quadrada (square root, unária)  [issue #3]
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

/** Módulo: resto da divisão de a por b (lança erro se b for zero) */
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

/** Potenciação: base elevada a exponent */
function power(base, exponent) {
  return Math.pow(base, exponent);
}

/** Raiz quadrada de n (lança erro para números negativos) */
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Não é possível calcular a raiz quadrada de número negativo.');
  }
  return Math.sqrt(n);
}

const operations = { add, subtract, multiply, divide, modulo, power, sqrt: squareRoot };

// Operações que recebem apenas um operando
const unary = new Set(['sqrt']);

// Símbolos e apelidos aceitos para cada operação
const aliases = {
  '+': 'add',
  '-': 'subtract',
  '*': 'multiply',
  x: 'multiply',
  '×': 'multiply',
  '/': 'divide',
  '÷': 'divide',
  '%': 'modulo',
  '^': 'power',
  '**': 'power',
  squareRoot: 'sqrt',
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
    throw new Error(
      `Operação inválida: "${op}". Use add, subtract, multiply, divide, modulo, power ou sqrt.`
    );
  }
  const x = Number(a);
  if (unary.has(name)) {
    if (!Number.isFinite(x)) {
      throw new Error('Os operandos devem ser números válidos.');
    }
    return fn(x);
  }
  const y = Number(b);
  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    throw new Error('Os operandos devem ser números válidos.');
  }
  return fn(x, y);
}

function usage() {
  return [
    'Uso: node src/calculator.js <operação> <a> <b>',
    '       node src/calculator.js sqrt <n>',
    'Operações: add (+), subtract (-), multiply (*), divide (/), modulo (%), power (^), sqrt',
    'Exemplo: node src/calculator.js add 2 3',
  ].join('\n');
}

function main(argv) {
  let args = argv;
  // Aceita também a forma "a <símbolo> b"
  if (args.length === 3 && aliases[args[1]]) {
    args = [args[1], args[0], args[2]];
  }
  const isUnary = args.length === 2 && unary.has(aliases[args[0]] || args[0]);
  if (args.length !== 3 && !isUnary) {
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

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot, calculate };
