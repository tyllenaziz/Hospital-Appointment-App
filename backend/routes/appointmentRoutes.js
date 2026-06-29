const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor'); // Required to bridge the User -> Doctor link

// 1. CREATE A NEW APPOINTMENT (Patient booking a doctor)
// Path: POST /api/appointments/book
router.post('/book', async (req, res) => {
  try {
    const { patientId, doctorId, date, time } = req.body;
    const newAppointment = new Appointment({ 
        patientId, 
        doctorId, 
        date, 
        time 
    });
    await newAppointment.save();
    res.status(201).json({ message: "Appointment booked successfully!", appointment: newAppointment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. GET APPOINTMENTS FOR A PATIENT (To show on Patient's phone)
// Path: GET /api/appointments/patient/:id
router.get('/patient/:id', async (req, res) => {
  try {
    // .populate('doctorId') fills in the doctor's name, specialty, etc.
    const appointments = await Appointment.find({ patientId: req.params.id })
        .populate('doctorId')
        .sort({ createdAt: -1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 3. GET APPOINTMENTS FOR A DOCTOR (To show on Doctor's phone)
// Path: GET /api/appointments/doctor/:userId
router.get('/doctor/:id', async (req, res) => {
    try {
      // It looks in the DOCTORS collection for a document 
      // where 'userId' matches the ID from the URL
      const doctorProfile = await Doctor.findOne({ userId: req.params.id });
      
      if (!doctorProfile) {
        // THIS IS WHERE YOUR 404 IS COMING FROM
        return res.status(404).json({ message: "Doctor profile not found" });
      }
  
      const appointments = await Appointment.find({ doctorId: doctorProfile._id })
        .populate('patientId', 'name email medicalProfile')
        .sort({ createdAt: -1 });
  
      res.json(appointments);
    } catch (err) {
      res.status(500).json({ message: "Server Error" });
    }
});

module.exports = router;