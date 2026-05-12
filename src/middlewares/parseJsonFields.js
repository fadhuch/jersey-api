const ApiError = require('../utils/apiError');

const parseJsonFields = (fields = []) => (req, res, next) => {
  for (const field of fields) {
    if (typeof req.body[field] === 'string') {
      try {
        req.body[field] = JSON.parse(req.body[field]);
      } catch (error) {
        return next(new ApiError(`Invalid JSON provided for ${field}`, 400));
      }
    }
  }
  return next();
};

module.exports = parseJsonFields;
