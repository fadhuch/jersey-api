const app = require('./app');
const env = require('./config/env');
const connectDatabase = require('./database/connect');
const logger = require('./utils/logger');

(async () => {
  await connectDatabase();

  app.listen(env.port, () => {
    logger.info(`Server running on port ${env.port}`);
  });
})();
