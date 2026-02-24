const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const Invoice = require('../models/Invoice');
const { protect, adminOnly } = require('../middleware/auth');

// Helper: Generate invoice for an order
async function createInvoice(order) {
    const invoiceId = 'INV-' + Date.now().toString().slice(-8);
    const invoice = await Invoice.create({
        invoiceId,
        orderId: order.orderId,
        order: order._id,
        customerName: order.name,
        customerEmail: order.email,
        customerPhone: order.phone || '',
        customerAddress: order.address,
        items: order.items.map(i => ({ name: i.name, price: i.price, qty: i.qty })),
        subtotal: order.subtotal,
        tax: order.tax,
        total: order.total,
        payment: order.payment,
        date: order.date
    });
    return invoice;
}

// @route   POST /api/orders
// @desc    Place a new order (checkout) - logged in users
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const { name, phone, address, items, payment } = req.body;

        if (!name || !phone || !address || !items || items.length === 0 || !payment) {
            return res.status(400).json({ success: false, message: 'Please fill in all required fields' });
        }

        const paymentLabels = { cod: 'Cash on Delivery', bkash: 'bKash', card: 'Credit/Debit Card', nagad: 'Nagad', rocket: 'Rocket' };
        const paymentLabel = paymentLabels[payment] || payment;

        // Calculate totals
        let subtotal = 0;
        const orderItems = [];

        for (const item of items) {
            const product = await Product.findById(item.productId);
            if (!product) {
                return res.status(400).json({ success: false, message: `Product not found: ${item.name}` });
            }
            if (product.stock < item.qty) {
                return res.status(400).json({ success: false, message: `Insufficient stock for ${product.name}. Available: ${product.stock}` });
            }

            orderItems.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                qty: item.qty,
                emoji: product.emoji
            });
            subtotal += product.price * item.qty;
        }

        const tax = subtotal * 0.05;
        const total = subtotal + tax;
        const orderId = 'WB' + Date.now().toString().slice(-6);

        const order = await Order.create({
            orderId,
            user: req.user._id,
            email: req.user.email,
            name,
            phone,
            address,
            items: orderItems,
            subtotal: parseFloat(subtotal.toFixed(2)),
            tax: parseFloat(tax.toFixed(2)),
            total: parseFloat(total.toFixed(2)),
            payment: paymentLabel,
            status: 'processing',
            date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
        });

        // Update product stock
        for (const item of orderItems) {
            await Product.findByIdAndUpdate(item.productId, {
                $inc: { stock: -item.qty, sold: item.qty }
            });
        }

        // Auto-generate invoice
        const invoice = await createInvoice(order);

        res.status(201).json({
            success: true,
            message: 'Order placed successfully!',
            order,
            invoice
        });
    } catch (error) {
        console.error('Order error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// @route   POST /api/orders/guest
// @desc    Place order without account (guest checkout)
// @access  Public
router.post('/guest', async (req, res) => {
    try {
        const { name, email, phone, address, items, payment } = req.body;

        if (!name || !email || !phone || !address || !items || items.length === 0 || !payment) {
            return res.status(400).json({ success: false, message: 'Please fill in all required fields including email' });
        }

        // Validate email format
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            return res.status(400).json({ success: false, message: 'Please enter a valid email address' });
        }

        const paymentLabels = { cod: 'Cash on Delivery', bkash: 'bKash', card: 'Credit/Debit Card', nagad: 'Nagad', rocket: 'Rocket' };
        const paymentLabel = paymentLabels[payment] || payment;

        // Calculate totals
        let subtotal = 0;
        const orderItems = [];

        for (const item of items) {
            const product = await Product.findById(item.productId);
            if (!product) {
                return res.status(400).json({ success: false, message: `Product not found: ${item.name}` });
            }
            if (product.stock < item.qty) {
                return res.status(400).json({ success: false, message: `Insufficient stock for ${product.name}. Available: ${product.stock}` });
            }

            orderItems.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                qty: item.qty,
                emoji: product.emoji
            });
            subtotal += product.price * item.qty;
        }

        const tax = subtotal * 0.05;
        const total = subtotal + tax;
        const orderId = 'WB' + Date.now().toString().slice(-6);

        const order = await Order.create({
            orderId,
            user: null,
            isGuest: true,
            email,
            name,
            phone,
            address,
            items: orderItems,
            subtotal: parseFloat(subtotal.toFixed(2)),
            tax: parseFloat(tax.toFixed(2)),
            total: parseFloat(total.toFixed(2)),
            payment: paymentLabel,
            status: 'processing',
            date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
        });

        // Update product stock
        for (const item of orderItems) {
            await Product.findByIdAndUpdate(item.productId, {
                $inc: { stock: -item.qty, sold: item.qty }
            });
        }

        // Auto-generate invoice
        const invoice = await createInvoice(order);

        res.status(201).json({
            success: true,
            message: 'Order placed successfully!',
            order,
            invoice
        });
    } catch (error) {
        console.error('Guest order error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// @route   GET /api/orders/my
// @desc    Get current user's orders
// @access  Private
router.get('/my', protect, async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json({ success: true, orders });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// @route   GET /api/orders
// @desc    Get all orders (Admin)
// @access  Private/Admin
router.get('/', protect, adminOnly, async (req, res) => {
    try {
        const { status, search } = req.query;
        let filter = {};

        if (status && status !== 'all') {
            filter.status = status;
        }
        if (search) {
            const searchRegex = new RegExp(search, 'i');
            filter.$or = [
                { orderId: searchRegex },
                { name: searchRegex },
                { email: searchRegex }
            ];
        }

        const orders = await Order.find(filter).sort({ createdAt: -1 });
        res.json({ success: true, orders });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// @route   PUT /api/orders/:orderId/status
// @desc    Update order status (Admin)
// @access  Private/Admin
router.put('/:orderId/status', protect, adminOnly, async (req, res) => {
    try {
        const { status } = req.body;
        const validStatuses = ['processing', 'confirmed', 'shipped', 'delivered', 'cancelled'];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({ success: false, message: 'Invalid status' });
        }

        const order = await Order.findOne({ orderId: req.params.orderId });
        if (!order) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }

        // If cancelling, restore stock
        if (status === 'cancelled' && order.status !== 'cancelled') {
            for (const item of order.items) {
                if (item.productId) {
                    await Product.findByIdAndUpdate(item.productId, {
                        $inc: { stock: item.qty, sold: -item.qty }
                    });
                }
            }
        }

        order.status = status;
        await order.save();

        res.json({ success: true, message: 'Order status updated', order });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// @route   GET /api/orders/:orderId/invoice
// @desc    Get invoice for an order
// @access  Private
router.get('/:orderId/invoice', protect, async (req, res) => {
    try {
        let invoice = await Invoice.findOne({ orderId: req.params.orderId });

        // If no invoice exists, generate one
        if (!invoice) {
            const order = await Order.findOne({ orderId: req.params.orderId });
            if (!order) {
                return res.status(404).json({ success: false, message: 'Order not found' });
            }

            // Verify access: admin or order owner
            if (req.user.role !== 'admin' && order.user.toString() !== req.user._id.toString()) {
                return res.status(403).json({ success: false, message: 'Access denied' });
            }

            invoice = await createInvoice(order);
        }

        res.json({ success: true, invoice });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
