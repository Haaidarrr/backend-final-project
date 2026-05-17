const express = require('express');
const bcrypt = require('bcrypt');
const router = express.Router();
const User = require('../models/User');

router.get('/register', (req, res) => {
  res.render('register');
});

router.post('/register', async (req, res) => {
    const { fullName, email, password, phone } = req.body;
    
    if (password.length < 6 || password.length > 12) {
        return res.send('Password harus 6-12 karakter');
}

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({
    fullName,
    email,
    password: hashedPassword,
    phone,
    role: 'user'
  });

  res.redirect('/login');
});

router.get('/login', (req, res) => {
  res.render('login');
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.send('Email tidak ditemukan');
  }

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    return res.send('Password salah');
  }

  req.session.user = user;

  if (user.role === 'admin') {
    return res.redirect('/admin/products');
  }

  res.redirect('/catalog');
});

router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/login');
});

module.exports = router;