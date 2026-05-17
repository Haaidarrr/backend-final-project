const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Invoice = require('../models/Invoice');

router.get('/catalog', async (req, res) => {
  const products = await Product.find().populate('category');
  res.render('user/catalog', { products });
});

router.post('/checkout', async (req, res) => {
  const {
    productName,
    quantity,
    subtotal,
    address,
    postalCode,
    total
  } = req.body;

  const invoiceNumber = 'INV-' + Date.now();

  await Invoice.create({
    invoiceNumber,
    products: [
      {
        productName,
        quantity,
        subtotal
      }
    ],
    address,
    postalCode,
    total
  });

  res.send('Invoice berhasil dibuat');
});

module.exports = router;