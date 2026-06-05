const Category = require('../models/Category');

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
const getCategories = async (req, res) => {
    const categories = await Category.find();
    res.status(200).json({
        success: true,
        data: categories
    });
};

// @desc    Create a category
// @route   POST /api/categories
// @access  Private (Admin)
const createCategory = async (req, res) => {
    const category = await Category.create(req.body);
    res.status(201).json({
        success: true,
        data: category
    });
};

module.exports = {
    getCategories,
    createCategory
};
