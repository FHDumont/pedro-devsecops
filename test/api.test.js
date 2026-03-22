'use strict';

const { test, describe } = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('../src/server');

describe('Calculadora API', () => {
  test('GET / retorna ajuda', async () => {
    const res = await request(app).get('/');
    assert.strictEqual(res.status, 200);
    assert.ok(res.body.endpoints);
  });

  test('GET /soma', async () => {
    const res = await request(app).get('/soma').query({ a: 2, b: 3 });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.resultado, 5);
  });

  test('GET /divisao por zero', async () => {
    const res = await request(app).get('/divisao').query({ a: 1, b: 0 });
    assert.strictEqual(res.status, 400);
  });
});
