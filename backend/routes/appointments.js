const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment'); // Check karo 'Appointments' vs 'Appointment'

// Book Appointment
router.post('/book', async (req, res) => {
  try {
    console.log("Incoming Data:", req.body); // Terminal mein check karo patientId aa raha hai ya nahi

    // Check karo ki required fields hain ya nahi
    if (!req.body.patientId || !req.body.doctorId) {
      return res.status(400).json({ 
        success: false, 
        msg: "Bhai, Patient ID ya Doctor ID missing hai!" 
      });
    }

    const newApp = new Appointment(req.body);
    await newApp.save();
    
    // Success response mein 'success: true' bhejo taaki frontend alert dikha sake
    res.json({ success: true, msg: "Appointment Requested!" });
    
  } catch (err) {
    console.error("Booking Error:", err);
    res.status(500).json({ success: false, msg: "Error Booking", error: err.message });
  }
});

// Get Appointments
router.get('/my-list/:id', async (req, res) => {
  try {
    const { id } = req.params;
    // $or logic sahi hai, bas ensure karo IDs match ho rahi hain
    const list = await Appointment.find({
      $or: [{ patientId: id }, { doctorId: id }]
    }).sort({ createdAt: -1 }); // Nayi booking pehle dikhegi

    res.json(list);
  } catch (err) {
    console.error("Fetch Error:", err);
    res.status(500).send("Error Fetching");
  }
});

module.exports = router;