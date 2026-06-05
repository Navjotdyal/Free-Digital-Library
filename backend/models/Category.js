const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a category name'],
        unique: true,
        trim: true,
    },
    slug: {
        type: String,
        unique: true,
    },
    description: String,
    icon: String,
}, {
    timestamps: true,
});

// Create category slug from the name
categorySchema.pre('save', function (next) {
    this.slug = this.name.toLowerCase().split(' ').join('-');
    next();
});

module.exports = mongoose.model('Category', categorySchema);
