const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  birthYear: { type: Number, required: true },
  role: { type: String, required: true, enum: ['client', 'master'] },
  profilePictureUrl: { type: String },
  // Dodatna polja za majstore
  phoneNumber: { type: String },
  city: { type: String },
  specialties: [{ type: String }],
  description: { type: String },
  ratings: [{
    rating: { type: Number, min: 1, max: 5 },
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  }]
});

// Hešovanje lozinke pre snimanja
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Metoda za provjeru lozinke
UserSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', UserSchema);

module.exports = User;