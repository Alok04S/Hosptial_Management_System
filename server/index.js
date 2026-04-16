const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// 1. Middlewares (Ye sabse upar hone chahiye)
app.use(cors());
app.use(express.json());

// 2. Test Route (Ye check karne ke liye ki server sahi hai)
app.get('/test', (req, res) => {
    res.send("Backend is working and reachable!");
});

// 3. Auth Routes
// Dhyan dein: folder ka naam 'routes' aur file ka naam 'auth.js' hona chahiye
app.use('/api/auth', require('./routes/auth'));

// 4. Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:2017/mediconnect')
    .then(() => console.log("MongoDB Connected..."))
    .catch(err => console.log("DB Connection Error:", err));

const PORT = 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));