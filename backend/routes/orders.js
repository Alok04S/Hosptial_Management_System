const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// 1. Patient order place karega
router.post('/place', async (req, res) => {
    try {
        const newOrder = new Order(req.body);
        await newOrder.save();
        res.status(201).json(newOrder);
    } catch (err) {
        res.status(500).json(err);
    }
});

// 2. Medical store saare orders dekhega
router.get('/all', async (req, res) => {
    try {
        const orders = await Order.find().populate('patient', 'name');
        res.json(orders);
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;