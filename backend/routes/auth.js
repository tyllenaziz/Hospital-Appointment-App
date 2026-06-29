const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const User = require('../models/User'); // We need the User model for the update route

// 1. REGISTER ROUTE
// Path: /api/auth/register
router.post('/register', authController.register);

// 2. LOGIN ROUTE
// Path: /api/auth/login
router.post('/login', authController.login);

// 3. UPDATE MEDICAL PROFILE ROUTE
// Path: /api/auth/profile/:id
router.put('/profile/:id', async (req, res) => {
    try {
        const { medicalProfile } = req.body;
        
        // findByIdAndUpdate takes 3 arguments:
        // 1. The ID of the user
        // 2. The data to update
        // 3. { new: true } which tells MongoDB to return the NEW updated data
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            { medicalProfile },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ 
            message: "Medical records updated successfully!", 
            user: {
                id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role,
                medicalProfile: updatedUser.medicalProfile // Return the new profile data
            }
        });
    } catch (err) {
        console.error("Update Error:", err);
        res.status(500).json({ message: "Server Error", error: err.message });
    }
});

module.exports = router;