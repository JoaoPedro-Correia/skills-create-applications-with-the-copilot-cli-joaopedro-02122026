const { add, subtract, multiply, divide, calculate } = require('../calculator');

describe('addition', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('números negativos', () => expect(add(-2, -3)).toBe(-5));
  test('positivo + negativo', () => expect(add(5, -3)).toBe(2));
  test('com zero', () => expect(add(7, 0)).toBe(7));
  test('decimais', () => expect(add(0.1, 0.2)).toBeCloseTo(0.3));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('resultado negativo', () => expect(subtract(4, 10)).toBe(-6));
  test('números negativos', () => expect(subtract(-5, -3)).toBe(-2));
  test('com zero', () => expect(subtract(7, 0)).toBe(7));
  test('decimais', () => expect(subtract(0.3, 0.1)).toBeCloseTo(0.2));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('por zero', () => expect(multiply(5, 0)).toBe(0));
  test('sinais diferentes', () => expect(multiply(-3, 4)).toBe(-12));
  test('dois negativos', () => expect(multiply(-3, -4)).toBe(12));
  test('decimais', () => expect(multiply(0.5, 4)).toBe(2));
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('resultado decimal', () => expect(divide(1, 4)).toBe(0.25));
  test('sinais diferentes', () => expect(divide(-10, 2)).toBe(-5));
  test('zero dividido por número', () => expect(divide(0, 5)).toBe(0));
  test('divisão por zero lança erro', () => {
    expect(() => divide(10, 0)).toThrow('Divisão por zero');
  });
  test('zero dividido por zero lança erro', () => {
    expect(() => divide(0, 0)).toThrow('Divisão por zero');
  });
});

describe('calculate', () => {
  test.each([
    ['add', 2, 3, 5],
    ['+', 2, 3, 5],
    ['subtract', 10, 4, 6],
    ['-', 10, 4, 6],
    ['multiply', 45, 2, 90],
    ['*', 45, 2, 90],
    ['x', 45, 2, 90],
    ['divide', 20, 5, 4],
    ['/', 20, 5, 4],
  ])('%s %d %d = %d', (op, a, b, expected) => {
    expect(calculate(op, a, b)).toBe(expected);
  });

  test('operação inválida', () => {
    expect(() => calculate('pow', 2, 3)).toThrow('Operação inválida');
  });
  test('operando não numérico', () => {
    expect(() => calculate('add', NaN, 3)).toThrow('números válidos');
  });
  test('divisão por zero', () => {
    expect(() => calculate('divide', 1, 0)).toThrow('Divisão por zero');
  });
});
