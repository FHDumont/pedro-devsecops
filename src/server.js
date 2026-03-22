'use strict';

const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const calculatorRoutes = require('./routes/calculator');

const app = express();
const PORT = Number.parseInt(process.env.PORT, 10) || 3000;

app.disable('x-powered-by');
app.use(helmet());
app.use(express.json({ limit: '4kb' }));

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

app.use('/', calculatorRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada', path: req.path });
});

app.use((err, req, res, next) => {
  if (res.headersSent) {
    next(err);
    return;
  }
  const status = err.status || 500;
  res.status(status).json({
    erro: status === 500 ? 'Erro interno' : err.message,
  });
});

if (require.main === module) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`API escutando em http://0.0.0.0:${PORT}`);
  });
}

module.exports = app;
