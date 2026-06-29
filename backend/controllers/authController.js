const User = require('../models/User');
const Doctor = require('../models/Doctor'); // We import the Doctor model to create a profile
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// --- REGISTER LOGIC ---
exports.register = async (req, res) => {
  try {
    // We now accept specialty, fees, and experience in the body for doctors
    const { name, email, password, role, specialty, fees, experience } = req.body;

    // 1. Check if user already exists
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: "User already exists" });

    // 2. Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Create and Save User (This allows them to LOG IN)
    user = new User({
      name,
      email,
      password: hashedPassword,
      role: role || 'patient'
    });

    const savedUser = await user.save();

    // 4. IF the user is a doctor, create their searchable Profile
    if (role === 'doctor') {
      const newDoctorProfile = new Doctor({
        userId: savedUser._id, // Linking the User account to the Doctor profile
        name: name,
        specialty: specialty || "General Physician",
        fees: fees || 50,
        experience: experience || 1,
        image: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png", // Default avatar
        bio: "Dedicated medical professional committed to providing excellent patient care."
      });
      await newDoctorProfile.save();
    }

    res.status(201).json({ message: "User registered successfully!" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// --- LOGIN LOGIC ---
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Check if user exists
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid Credentials" });

    // 2. Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid Credentials" });

    // 3. Create a Token
    const token = jwt.sign(
      { id: user._id, role: user.role }, 
      'secret_key_123', 
      { expiresIn: '1d' }
    );

    // Return user data (including medicalProfile for patients)
    res.json({
      token,
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email, 
        role: user.role,
        medicalProfile: user.medicalProfile 
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};