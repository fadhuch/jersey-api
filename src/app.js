const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');

const env = require('./config/env');
const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');
const notFound = require('./middlewares/notFound');
const sanitizeMiddleware = require('./middlewares/sanitizeMiddleware');
const paymentController = require('./modules/payments/controllers/payment.controller');

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.frontendUrl,
    credentials: true
  })
);

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    standardHeaders: true,
    legacyHeaders: false
  })
);

app.use(morgan('combined'));
app.post('/api/payments/webhook', express.raw({ type: 'application/json' }), paymentController.webhook);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(sanitizeMiddleware);

app.get('/health', (req, res) => {
  return res.status(200).json({ success: true, message: 'Server is healthy', data: {} });
});

app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
