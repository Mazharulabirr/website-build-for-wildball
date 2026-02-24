const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true,
        maxlength: 200
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price cannot be negative']
    },
    emoji: {
        type: String,
        default: '📦'
    },
    badge: {
        type: String,
        trim: true,
        default: ''
    },
    stock: {
        type: Number,
        required: true,
        min: 0,
        default: 0
    },
    sold: {
        type: Number,
        default: 0,
        min: 0
    },
    desc: {
        type: String,
        trim: true,
        default: ''
    },
    image: {
        type: String,
        default: ''
    },
    category: {
        type: String,
        trim: true,
        default: 'general'
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Virtual for stock status
productSchema.virtual('stockStatus').get(function() {
    if (this.stock <= 0) return 'out-of-stock';
    if (this.stock <= 10) return 'low-stock';
    return 'in-stock';
});

productSchema.set('toJSON', { virtuals: true });
productSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Product', productSchema);
