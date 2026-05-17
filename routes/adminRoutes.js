const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Category = require('../models/Category');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const multer = require('multer');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

router.get('/products', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  const products = await Product.find().populate('category');
  res.render('admin/products', { products });
});

router.get('/products/create', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  const categories = await Category.find();
  res.render('admin/create-product', { categories });
});

router.post('/products/create', upload.single('image'), async (req, res) => {
  const { category, name, price, stock } = req.body;

  await Product.create({
    category,
    name,
    price,
    stock,
    image: req.file.filename
  });

  res.redirect('/admin/products');
});

router.get('/products/edit/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  const categories = await Category.find();

  res.render('admin/edit-product', {
    product,
    categories
  });
});

router.put('/products/edit/:id', upload.single('image'), async (req, res) => {
  const { category, name, price, stock } = req.body;

  await Product.findByIdAndUpdate(req.params.id, {
    category,
    name,
    price,
    stock,
    image: req.file ? req.file.filename : undefined
  });

  res.redirect('/admin/products');
});

router.delete('/products/delete/:id', async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);

  res.redirect('/admin/products');
});

module.exports = router;