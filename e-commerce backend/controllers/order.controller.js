const Order = require('../models/order.model');
const Product = require('../models/products.model');

exports.createOrder = async (req, res) => {
    try {
        const { products, address, phone } = req.body;

        if (!products || products.length === 0) {
            return res.status(400).json({ message: "Cart is empty" });
        }

        let calculatedTotalPrice = 0;
        const finalOrderProducts = [];

        for (const item of products) {
            const productData = await Product.findById(item.product);

            if (!productData) {
                return res.status(404).json({ message: `Product ${item.product} not found` });
            }

            if (productData.countInStock < item.quantity) {
                return res.status(400).json({ 
                    message: `Stock limit reached for ${productData.name}. Available: ${productData.countInStock}` 
                });
            }

            calculatedTotalPrice += productData.price * item.quantity;

            finalOrderProducts.push({
                product: productData._id,
                quantity: item.quantity,
                price: productData.price 
            });

            productData.countInStock -= item.quantity;
            await productData.save();
        }

        const newOrder = new Order({
            user: req.user.id, 
            products: finalOrderProducts,
            totalPrice: calculatedTotalPrice,
            address,
            phone,
            status: 'pending',
            isPaid: false      
        });

        const savedOrder = await newOrder.save();
        res.status(201).json({ message: "Order placed successfully (COD)", order: savedOrder });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json("Order not found");

        if (status === 'received') {
            order.deliveredAt = Date.now();
            order.isPaid = true; 
        }

        if (status === 'refused' || status === 'refunded') {
            for (const item of order.products) {
                await Product.findByIdAndUpdate(item.product, { 
                    $inc: { countInStock: item.quantity } 
                });
            }
        }

        order.status = status;
        await order.save();
        res.status(200).json({ success: true, data: order });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.requestRefund = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order || !order.deliveredAt) {
            return res.status(400).json("Order not eligible for refund yet");
        }

        const diffInDays = (Date.now() - new Date(order.deliveredAt).getTime()) / (1000 * 3600 * 24);
        if (diffInDays > 14) {
            return res.status(400).json("Refund period (14 days) has expired");
        }

        order.status = 'refunded';
        for (const item of order.products) {
            await Product.findByIdAndUpdate(item.product, { $inc: { countInStock: item.quantity } });
        }

        await order.save();
        res.status(200).json({ message: "Refund processed successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate('user', 'username email') 
            .populate('products.product', 'name');
        res.status(200).json({ success: true, count: orders.length, data: orders });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id }).populate('products.product', 'name');
        res.status(200).json({ success: true, data: orders });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};