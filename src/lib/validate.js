'use strict';

const MAX_ABS = 1e15;

function toNumber(value, name) {
  if (value === undefined || value === null || value === '') {
    const e = new Error(`Parâmetro obrigatório: ${name}`);
    e.status = 400;
    throw e;
  }
  const n = Number(value);
  if (!Number.isFinite(n)) {
    const e = new Error(`${name} deve ser um número finito`);
    e.status = 400;
    throw e;
  }
  if (Math.abs(n) > MAX_ABS) {
    const e = new Error(`${name} fora do intervalo permitido`);
    e.status = 400;
    throw e;
  }
  return n;
}

function parseNumbers(req) {
  const q = req.query || {};
  const b = req.body || {};
  const aRaw = q.a !== undefined ? q.a : b.a;
  const bRaw = q.b !== undefined ? q.b : b.b;
  return {
    a: toNumber(aRaw, 'a'),
    b: toNumber(bRaw, 'b'),
  };
}

function helpPayload() {
  return {
    nome: 'Calculadora API',
    descricao: 'Endpoints GET com query ?a=&b= (números). Ex.: /soma?a=2&b=3',
    endpoints: [
      { path: '/', metodo: 'GET', descricao: 'Esta ajuda' },
      { path: '/soma', metodo: 'GET', descricao: 'a + b' },
      { path: '/subtracao', metodo: 'GET', descricao: 'a - b' },
      { path: '/multiplicacao', metodo: 'GET', descricao: 'a * b' },
      { path: '/divisao', metodo: 'GET', descricao: 'a / b' },
    ],
  };
}

module.exports = { parseNumbers, helpPayload };
