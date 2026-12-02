const { add, subtract, multiply, divide, modulo, power, squareRoot, calculate } = require('../calculator');

describe('addition', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('números negativos', () => expect(add(-2, -3)).toBe(-5));
  test('positivo + negativo', () => expect(add(5, -8)).toBe(-3));
  test('zero é elemento neutro', () => expect(add(7, 0)).toBe(7));
  test('decimais', () => expect(add(0.1, 0.2)).toBeCloseTo(0.3));
  test('números grandes', () => expect(add(1e15, 1e15)).toBe(2e15));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('resultado negativo', () => expect(subtract(4, 10)).toBe(-6));
  test('subtrair negativo', () => expect(subtract(5, -3)).toBe(8));
  test('subtrair de si mesmo', () => expect(subtract(9, 9)).toBe(0));
  test('decimais', () => expect(subtract(0.3, 0.1)).toBeCloseTo(0.2));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('por zero', () => expect(multiply(123, 0)).toBe(0));
  test('por um', () => expect(multiply(7, 1)).toBe(7));
  test('sinais diferentes', () => expect(multiply(-4, 3)).toBe(-12));
  test('dois negativos', () => expect(multiply(-4, -3)).toBe(12));
  test('decimais', () => expect(multiply(1.5, 2)).toBe(3));
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('resultado decimal', () => expect(divide(10, 4)).toBe(2.5));
  test('sinais diferentes', () => expect(divide(-20, 5)).toBe(-4));
  test('zero dividido por número', () => expect(divide(0, 5)).toBe(0));
  test('dividir por um', () => expect(divide(9, 1)).toBe(9));
  test('divisão por zero lança erro', () => {
    expect(() => divide(10, 0)).toThrow('Divisão por zero');
  });
  test('0 / 0 lança erro', () => {
    expect(() => divide(0, 0)).toThrow('Divisão por zero');
  });
});

describe('modulo', () => {
  test('10 % 3 = 1', () => expect(modulo(10, 3)).toBe(1));
  test('divisão exata', () => expect(modulo(9, 3)).toBe(0));
  test('dividendo menor que divisor', () => expect(modulo(2, 5)).toBe(2));
  test('dividendo negativo', () => expect(modulo(-7, 3)).toBe(-1));
  test('módulo por zero lança erro', () => {
    expect(() => modulo(5, 0)).toThrow('Módulo por zero');
  });
});

describe('power', () => {
  test('2 ^ 8 = 256', () => expect(power(2, 8)).toBe(256));
  test('expoente zero', () => expect(power(5, 0)).toBe(1));
  test('expoente negativo', () => expect(power(2, -2)).toBe(0.25));
  test('expoente fracionário', () => expect(power(9, 0.5)).toBe(3));
  test('base negativa', () => expect(power(-2, 3)).toBe(-8));
  test('0 ^ 0 = 1', () => expect(power(0, 0)).toBe(1));
});

describe('squareRoot', () => {
  test('raiz de 16 = 4', () => expect(squareRoot(16)).toBe(4));
  test('raiz de 0', () => expect(squareRoot(0)).toBe(0));
  test('raiz não exata', () => expect(squareRoot(2)).toBeCloseTo(1.41421356));
  test('número negativo lança erro', () => {
    expect(() => squareRoot(-4)).toThrow('raiz quadrada');
  });
});

describe('calculate', () => {
  test.each([
    ['+', 2, 3, 5],
    ['-', 10, 4, 6],
    ['*', 45, 2, 90],
    ['/', 20, 5, 4],
    ['add', 2, 3, 5],
    ['subtract', 10, 4, 6],
    ['multiply', 45, 2, 90],
    ['divide', 20, 5, 4],
    ['x', 6, 7, 42],
    ['×', 6, 7, 42],
    ['÷', 8, 2, 4],
    ['%', 10, 3, 1],
    ['modulo', 10, 3, 1],
    ['^', 2, 10, 1024],
    ['power', 2, 3, 8],
    ['sqrt', 16, undefined, 4],
  ])('%s %p %p = %p', (op, a, b, expected) => {
    expect(calculate(op, a, b)).toBe(expected);
  });

  test('aceita operandos em string', () => expect(calculate('add', '2', '3')).toBe(5));
  test('operação inválida', () => {
    expect(() => calculate('pow', 2, 3)).toThrow('Operação inválida');
  });
  test('operando não numérico', () => {
    expect(() => calculate('add', 'abc', 1)).toThrow('números válidos');
  });
  test('operando Infinity', () => {
    expect(() => calculate('add', Infinity, 1)).toThrow('números válidos');
  });
  test('divisão por zero via calculate', () => {
    expect(() => calculate('/', 1, 0)).toThrow('Divisão por zero');
  });
  test('sqrt negativo via calculate', () => {
    expect(() => calculate('sqrt', -1)).toThrow('raiz quadrada');
  });
  test('módulo por zero via calculate', () => {
    expect(() => calculate('%', 1, 0)).toThrow('Módulo por zero');
  });
});
