const Product = require('../models/products.model');
const slugify = require('slugify');

exports.createProduct = async (req, res) => {
    try {
        if (req.body.name) {
            req.body.slug = slugify(req.body.name, { lower: true });
        }
        const product = await Product.create(req.body);
        res.status(201).json({ success: true, data: product });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.getProducts = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 8;
        const skip = (page - 1) * limit;

        let filter = { isDeleted: false };
        
        if (req.query.category && req.query.category !== 'all') {
            filter.category = req.query.category;
        }

        const totalProducts = await Product.countDocuments(filter);
        
        const products = await Product.find(filter)
            .populate('category', 'name') 
            .sort({ createdAt: -1 }) 
            .skip(skip)
            .limit(limit);

        res.status(200).json({
            success: true,
            count: products.length,
            totalPages: Math.ceil(totalProducts / limit), 
            currentPage: page,
            data: products 
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

exports.getProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('category');
        if (!product) return res.status(404).json({ success: false, message: "Product not found" });
        res.status(200).json({ success: true, data: product });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        if (req.body.name) {
            req.body.slug = slugify(req.body.name, { lower: true });
        }
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!product) return res.status(404).json({ success: false, message: "Product not found" });
        res.status(200).json({ success: true, data: product });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, { isDeleted: true }, { new: true });
        if (!product) return res.status(404).json({ success: false, message: "Product not found" });
        res.status(200).json({ success: true, message: "Product deleted successfully" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};