const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
    invoiceId: {
        type: String,
        required: true,
        unique: true
    },
    orderId: {
        type: String,
        required: true
    },
    order: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Order'
    },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    customerPhone: { type: String, default: '' },
    customerAddress: { type: String, required: true },
    items: [{
        name: String,
        price: Number,
        qty: Number
    }],
    subtotal: { type: Number, required: true },
    tax: { type: Number, required: true },
    total: { type: Number, required: true },
    payment: { type: String, required: true },
    date: { type: String, required: true }
}, {
    timestamps: true
});

module.exports = mongoose.model('Invoice', invoiceSchema);
