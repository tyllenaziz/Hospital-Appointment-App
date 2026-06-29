const express = require('express');
const router = express.Router();

router.post('/check-symptoms', async (req, res) => {
    try {
        const { symptoms } = req.body;

        // This is a placeholder for real AI Logic
        // In a real app, you would call OpenAI or Gemini API here
        let diagnosis = "Based on your description, you might be experiencing a common cold or mild viral infection.";
        let recommendation = "Rest, stay hydrated, and monitor your temperature. If symptoms persist for more than 3 days, please book an appointment.";
        let specialist = "General Physician";

        // Simple keyword logic for simulation
        if (symptoms.toLowerCase().includes("tooth") || symptoms.toLowerCase().includes("gum")) {
            diagnosis = "Possible dental issue or tooth sensitivity.";
            specialist = "Dentist";
        } else if (symptoms.toLowerCase().includes("chest") || symptoms.toLowerCase().includes("heart")) {
            diagnosis = "Possible cardiovascular concern.";
            recommendation = "Please seek immediate medical attention if you feel sharp pain.";
            specialist = "Cardiologist";
        }

        res.json({ diagnosis, recommendation, specialist });
    } catch (err) {
        res.status(500).json({ message: "AI Assistant is resting. Try again later." });
    }
});

module.exports = router;