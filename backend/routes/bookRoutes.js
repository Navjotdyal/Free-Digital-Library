const express = require('express');
const router = express.Router();
const { getBooks, getBook, createBook } = require('../controllers/bookController');
const { protect, authorize } = require('../middleware/authMiddleware');
const { upload } = require('../middleware/upload');

router.get('/', getBooks);
router.get('/:id', getBook);

// Accept coverImage (image) + bookFile (pdf/epub) as multipart fields
router.post(
    '/',
    protect,
    authorize('writer', 'admin'),
    upload.fields([
        { name: 'coverImage', maxCount: 1 },
        { name: 'bookFile',   maxCount: 1 },
    ]),
    createBook
);

module.exports = router;
