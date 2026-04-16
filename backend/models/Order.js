const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    medicines: { type: String, required: true }, // Prescribed medicines
    amount: { type: Number, default: 500 }, // Dummy price for now
    status: { type: String, default: 'Pending' }, // Pending, Processed, Delivered
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', OrderSchema);