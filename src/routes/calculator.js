'use strict';

const express = require('express');
const { parseNumbers, helpPayload } = require('../lib/validate');

const router = express.Router();

function soma(a, b) {
  return a + b;
}

function subtracao(a, b) {
  return a - b;
}

function multiplicacao(a, b) {
  return a * b;
}

function divisao(a, b) {
  if (b === 0) {
    const e = new Error('Divisão por zero não permitida');
    e.status = 400;
    throw e;
  }
  return a / b;
}

router.get('/', (req, res) => {
  res.json(helpPayload());
});

function handleOp(req, res, fn) {
  try {
    const { a, b } = parseNumbers(req);
    const resultado = fn(a, b);
    res.json({ operacao: fn.name, a, b, resultado });
  } catch (e) {
    const status = e.status || 400;
    res.status(status).json({ erro: e.message });
  }
}

router.get('/soma', (req, res) => handleOp(req, res, soma));
router.get('/subtracao', (req, res) => handleOp(req, res, subtracao));
router.get('/multiplicacao', (req, res) => handleOp(req, res, multiplicacao));
router.get('/divisao', (req, res) => handleOp(req, res, divisao));

module.exports = router;
