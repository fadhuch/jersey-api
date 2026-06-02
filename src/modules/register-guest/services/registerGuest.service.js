const RegisterGuest = require('../models/registerGuest.model');

const createRegistration = async (payload) => {
  return RegisterGuest.create(payload);
};

const getRegistrations = async () => {
  return RegisterGuest.find().sort({ createdAt: -1 });
};

module.exports = {
  createRegistration,
  getRegistrations
};
