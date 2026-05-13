const app = require('../src/app');
const connectDatabase = require('../src/database/connect');

module.exports = async (req, res) => {
  await connectDatabase();
  return app(req, res);
};
