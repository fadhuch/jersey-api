const mongoose = require('mongoose');

const registerGuestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    numberOfGuests: { type: Number, required: true, min: 1 },
    attendingEvent: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('RegisterGuest', registerGuestSchema);
