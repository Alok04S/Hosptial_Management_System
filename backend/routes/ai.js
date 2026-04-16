const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");

router.post('/analyze', async (req, res) => {
    try {
        const { symptoms } = req.body;
        console.log("LOG: Symptoms ->", symptoms);

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_KEY);
        
        // FIX: Tumhari list ke mutabiq ye model name ekdum sahi hai
        const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

        const prompt = `As a medical assistant, analyze these symptoms: ${symptoms}. Give professional advice and suggest a specialist. Start with 'MediConnect AI Analysis:'.`;

        const result = await model.generateContent(prompt);
        const text = result.response.text();

        console.log("✅ SUCCESS: Gemini Responded!");
        res.json({ analysis: text });

    } catch (err) {
        console.error("❌ SDK ERROR:", err.message);
        res.status(500).json({ analysis: "AI Error: " + err.message });
    }
});

module.exports = router;