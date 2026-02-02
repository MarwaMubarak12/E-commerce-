const Cart = require('../models/cart.model');

exports.addToCart = async (req, res) => {
    try {
        const { productId, quantity, price } = req.body;
        const userId = req.user.id; 

        let cart = await Cart.findOne({ userId });

        if (cart) {
            const itemIndex = cart.items.findIndex(p => p.productId == productId);
            if (itemIndex > -1) {
                cart.items[itemIndex].quantity += quantity;
            } else {
                cart.items.push({ productId, quantity, price });
            }
        } else {
            cart = new Cart({
                userId,
                items: [{ productId, quantity, price }]
            });
        }

        cart.totalPrice = cart.items.reduce((acc, item) => acc + (item.quantity * item.price), 0);
        await cart.save();
        res.status(200).json({ message: "added to cart", cart });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateQuantity = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId, quantity } = req.body; 

        let cart = await Cart.findOne({ userId });
        if (!cart) return res.status(404).json({ message : "Cart Was not found" });

        const itemIndex = cart.items.findIndex(p => p.productId == productId);

        if (itemIndex > -1) {
            if (quantity > 0) {
                cart.items[itemIndex].quantity = quantity;
            } else {
                cart.items.splice(itemIndex, 1);
            }

            cart.totalPrice = cart.items.reduce((acc, item) => acc + (item.quantity * item.price), 0);
            await cart.save();
            return res.status(200).json({ message: "Quantity was updated", cart });
        } else {
            return res.status(404).json({ message: "Item was't found in cart" });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getCart = async (req, res) => {
    try {
        const userId = req.user.id;
        const cart = await Cart.findOne({ userId }).populate('items.productId', 'name image price');
        if (!cart) return res.status(200).json({ items: [], totalPrice: 0 });
        res.status(200).json(cart);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.removeFromCart = async (req, res) => {
    try {
        const userId = req.user.id;
        const { itemId } = req.params; 
        let cart = await Cart.findOne({ userId });
        if (cart) {
            cart.items = cart.items.filter(item => item._id.toString() !== itemId);
            cart.totalPrice = cart.items.reduce((acc, item) => acc + (item.quantity * item.price), 0);
            await cart.save();
            return res.status(200).json({ message: "Item was deleted from cart", cart });
        }
        res.status(404).json({ message: "Cart not found " });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.clearCart = async (req, res) => {
    try {
        const userId = req.user.id;
        await Cart.findOneAndDelete({ userId });
        res.status(200).json({ message: "Cart is empty now" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};



