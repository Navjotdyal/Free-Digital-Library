const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    book: {
        type: mongoose.Schema.ObjectId,
        ref: 'Book',
        required: true,
    },
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true,
    },
    rating: {
        type: Number,
        required: [true, 'Please add a rating between 1 and 5'],
        min: 1,
        max: 5,
    },
    comment: {
        type: String,
        required: [true, 'Please add a comment'],
    },
}, {
    timestamps: true,
});

// Prevent user from submitting more than one review per book
reviewSchema.index({ book: 1, user: 1 }, { unique: true });

// Static method to get avg rating and save
reviewSchema.statics.getAverageRating = async function (bookId) {
    const obj = await this.aggregate([
        {
            $match: { book: bookId },
        },
        {
            $group: {
                _id: '$book',
                averageRating: { $avg: '$rating' },
            },
        },
    ]);

    try {
        await this.model('Book').findByIdAndUpdate(bookId, {
            averageRating: obj[0] ? Math.round(obj[0].averageRating * 10) / 10 : 0,
            numReviews: obj[0] ? obj.length : 0,
        });
    } catch (err) {
        console.error(err);
    }
};

// Call getAverageRating after save
reviewSchema.post('save', function () {
    this.constructor.getAverageRating(this.book);
});

// Call getAverageRating before remove
reviewSchema.pre('remove', function () {
    this.constructor.getAverageRating(this.book);
});

module.exports = mongoose.model('Review', reviewSchema);
