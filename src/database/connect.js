const mongoose = require('mongoose');
const env = require('../config/env');
const logger = require('../utils/logger');

let cachedConnectionPromise;

const connectDatabase = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (cachedConnectionPromise) {
    return cachedConnectionPromise;
  }

  try {
    cachedConnectionPromise = mongoose.connect(env.mongoUri);
    await cachedConnectionPromise;
    logger.info('MongoDB connected successfully');
    return mongoose.connection;
  } catch (error) {
    cachedConnectionPromise = undefined;
    logger.error(`MongoDB connection failed: ${error.message}`);
    throw error;
  }
};

module.exports = connectDatabase;
