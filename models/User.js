const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 40
  },
  email: {
    type: String,
    required: true,
    match: /@gmail\.com$/
  },
password: {
  type: String,
  required: true
},
  phone: {
    type: String,
    required: true,
    match: /^08/
  },
  role: {
    type: String,
    enum: ['admin', 'user'],
    default: 'user'
  }
});

module.exports = mongoose.model('User', userSchema);