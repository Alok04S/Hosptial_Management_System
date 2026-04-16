const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// @route   POST api/auth/register
router.post('/register', async (req, res) => {
  console.log("Request register tak pahunchi!"); 
    console.log("Body mein kya aaya:", req.body);

  try {
    const { email, password, role } = req.body;
const user = await User.findOne({ email });

if (!user) return res.status(400).json({ msg: "User not found" });

// CHECK ROLE: Agar user ka role database mein 'patient' hai aur wo 'doctor' ban ke login kar raha hai
if (user.role !== role) {
    return res.status(403).json({ msg: "Invalid Role Selection! Aap is role ke liye authorized nahi hain." });
}

    // 2. Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Create & Save User
    user = new User({ 
        name, 
        email, 
        password: hashedPassword, 
        role: role || 'patient' // Default role patient rakha hai
    });

    await user.save();
    console.log("✅ User Saved in DB Successfully!");
    res.json({ msg: "Registration Successful" });

  } catch (err) {
    console.error("❌ Registration Error:", err.message);
    res.status(500).json({ msg: "Server Error during registration", error: err.message });
  }
});

// @route   POST api/auth/login
// backend/routes/auth.js (Login part)
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) return res.status(400).json({ msg: "User does not exist" });

        // Password check logic... (bcrypt.compare)

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

        // SABSE IMPORTANT: res.data mein 'user' bhej rahe ho ya nahi?
        res.json({
            token,
            user: {
                _id: user._id, // Ensure karo ye field yahan hai
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get All Doctors
router.get('/doctors', async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor' }).select('name specialization _id');
    res.json(doctors);
  } catch (err) {
    console.error("Fetch Doctors Error:", err.message);
    res.status(500).send("Server Error");
  }
});

// Test Route
router.get('/test', (req, res) => {
  res.send("Auth route working perfectly!");
});

module.exports = router;