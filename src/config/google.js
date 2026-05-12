const { OAuth2Client } = require('google-auth-library');
const env = require('./env');

const googleClient = env.googleClientId ? new OAuth2Client(env.googleClientId) : null;

module.exports = googleClient;
