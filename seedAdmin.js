require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');

mongoose.connect(process.env.MONGO_URI)
.then(async () => {

  const hashed = await bcrypt.hash('admin123', 10);

  await User.create({
    fullName: 'Admin',
    email: 'admin@gmail.com',
    password: hashed,
    phone: '08123456789',
    role: 'admin'
  });

  console.log('Admin Created');
  process.exit();
});