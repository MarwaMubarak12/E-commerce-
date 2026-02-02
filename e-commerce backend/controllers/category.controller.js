const Category = require('../models/category.model');
const slugify = require('slugify');

exports.addCat = async (req, res) => {
    try {
        const { name, parent } = req.body;
        const category = await Category.create({
            name,
            parent: parent || null,
            slug: slugify(name || '', { lower: true })
        });
        res.status(201).json({ success: true, data: category });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.getAllMain = async (req, res) => {
    try {
        const categories = await Category.find({ parent: null });
        res.status(200).json(categories);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getSubs = async (req, res) => {
    try {
        const subs = await Category.find({ parent: req.params.parentId });
        res.status(200).json(subs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};