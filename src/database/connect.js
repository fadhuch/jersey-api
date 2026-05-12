const mongoose = require('mongoose');
const env = require('../config/env');
const logger = require('../utils/logger');

const connectDatabase = async () => {
  try {
    await mongoose.connect(env.mongoUri);
    logger.info('MongoDB connected successfully');
  } catch (error) {
    logger.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDatabase;
