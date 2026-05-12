const { ZodError } = require('zod');
const logger = require('../utils/logger');

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      data: {
        errors: err.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message }))
      }
    });
  }

  logger.error(err.message, { stack: err.stack, path: req.path });

  return res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal server error',
    data: {}
  });
};

module.exports = errorHandler;
