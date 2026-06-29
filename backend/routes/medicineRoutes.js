const express = require('express');
const router = express.Router();
const Medicine = require('../models/Medicine');

// GET all medicines
router.get('/all', async (req, res) => {
  try {
    const medicines = await Medicine.find();
    res.json(medicines);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new medicine (Add data via Thunder Client)
router.post('/add', async (req, res) => {
  const medicine = new Medicine(req.body);
  try {
    const newMed = await medicine.save();
    res.status(201).json(newMed);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;