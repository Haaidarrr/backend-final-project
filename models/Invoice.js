const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  invoiceNumber: String,
  products: [
    {
      productName: String,
      quantity: Number,
      subtotal: Number
    }
  ],
  address: {
    type: String,
    required: true,
    minlength: 10,
    maxlength: 100
  },
  postalCode: {
    type: String,
    required: true,
    match: /^[0-9]{5}$/
  },
  total: Number
});

module.exports = mongoose.model('Invoice', invoiceSchema);