const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  // THIS LINE IS THE LINK:
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  name: { type: String, required: true },
  specialty: { type: String, required: true },
  experience: { type: Number, required: true },
  bio: { type: String },
  fees: { type: Number, required: true },
  rating: { type: Number, default: 4.5 },
  image: { type: String },
  availableSlots: [String],
});

module.exports = mongoose.model('Doctor', doctorSchema);