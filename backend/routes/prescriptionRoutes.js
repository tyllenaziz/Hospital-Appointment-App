const express = require('express');
const router = express.Router();
const Prescription = require('../models/Prescription');

// 1. Doctor creates a prescription
router.post('/create', async (req, res) => {
  try {
    const newPrescription = new Prescription(req.body);
    await newPrescription.save();
    res.status(201).json({ message: "Prescription issued!", prescription: newPrescription });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. Patient gets all their prescriptions
router.get('/patient/:id', async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patientId: req.params.id })
      .populate('doctorId', 'name') // This "swaps" the ID for the Doctor's Name
      .sort({ date: -1 });
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;