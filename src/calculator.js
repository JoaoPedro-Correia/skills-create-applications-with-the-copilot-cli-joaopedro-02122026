#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - add / +        adição
 *   - subtract / -   subtração
 *   - multiply / x   multiplicação
 *   - divide / /     divisão (erro em caso de divisão por zero)
 *
 * Uso: node src/calculator.js <operação> <a> <b>
 * Exemplo: node src/calculator.js add 2 3
 */

// Adição: a + b
function add(a, b) {
  return a + b;
}

// Subtração: a - b
function subtract(a, b) {
  return a - b;
}

// Multiplicação: a * b
function multiply(a, b) {
  return a * b;
}

// Divisão: a / b (lança erro se b for zero)
function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

const operations = {
  add, '+': add,
  subtract, '-': subtract,
  multiply, x: multiply, '*': multiply,
  divide, '/': divide,
};

function calculate(operation, a, b) {
  const fn = operations[operation];
  if (!fn) {
    throw new Error(`Operação inválida: "${operation}". Use add, subtract, multiply ou divide.`);
  }
  if (Number.isNaN(a) || Number.isNaN(b)) {
    throw new Error('Os operandos devem ser números válidos.');
  }
  return fn(a, b);
}

function main() {
  const [operation, rawA, rawB] = process.argv.slice(2);
  if (!operation || rawA === undefined || rawB === undefined) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide> <a> <b>');
    process.exit(1);
  }
  try {
    console.log(calculate(operation, Number(rawA), Number(rawB)));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { add, subtract, multiply, divide, calculate };
