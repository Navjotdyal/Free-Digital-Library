const Book = require('../models/Book');
const Category = require('../models/Category');
const { uploadToCloudinary } = require('../middleware/upload');

// @desc    Get all books with filtering and pagination
// @route   GET /api/books
// @access  Public
const getBooks = async (req, res) => {
    let query;

    const reqQuery = { ...req.query };
    const removeFields = ['select', 'sort', 'page', 'limit', 'search'];
    removeFields.forEach(param => delete reqQuery[param]);

    let queryStr = JSON.stringify(reqQuery);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);

    query = Book.find(JSON.parse(queryStr)).populate('category author', 'name name profilePicture');

    if (req.query.search) {
        query = query.find({
            $or: [
                { title: { $regex: req.query.search, $options: 'i' } },
                { description: { $regex: req.query.search, $options: 'i' } }
            ]
        });
    }

    if (req.query.select) {
        const fields = req.query.select.split(',').join(' ');
        query = query.select(fields);
    }

    if (req.query.sort) {
        const sortBy = req.query.sort.split(',').join(' ');
        query = query.sort(sortBy);
    } else {
        query = query.sort('-createdAt');
    }

    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = await Book.countDocuments();

    query = query.skip(startIndex).limit(limit);

    const books = await query;

    const pagination = {};
    if (endIndex < total) pagination.next = { page: page + 1, limit };
    if (startIndex > 0) pagination.prev = { page: page - 1, limit };

    res.status(200).json({ success: true, count: books.length, pagination, data: books });
};

// @desc    Get single book
// @route   GET /api/books/:id
// @access  Public
const getBook = async (req, res) => {
    const book = await Book.findById(req.params.id).populate('category author');

    if (!book) {
        res.status(404);
        throw new Error('Book not found');
    }

    res.status(200).json({ success: true, data: book });
};

// @desc    Create new book (with file uploads)
// @route   POST /api/books
// @access  Private (Writer/Admin)
const createBook = async (req, res) => {
    // Verify Cloudinary is configured
    if (
        !process.env.CLOUDINARY_CLOUD_NAME ||
        process.env.CLOUDINARY_CLOUD_NAME === 'your_cloud_name'
    ) {
        res.status(500);
        throw new Error(
            'Cloudinary is not configured. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in your .env file.'
        );
    }

    if (!req.files?.coverImage) {
        res.status(400);
        throw new Error('Please upload a cover image');
    }
    if (!req.files?.bookFile) {
        res.status(400);
        throw new Error('Please upload a book file (PDF or ePub)');
    }

    // Upload cover image to Cloudinary
    const coverImageUrl = await uploadToCloudinary(req.files.coverImage[0].buffer, {
        folder: 'free-library/covers',
        resource_type: 'image',
        transformation: [{ width: 800, crop: 'limit', quality: 'auto' }],
    });

    // Detect file type from mimetype
    const bookFileMime = req.files.bookFile[0].mimetype;
    const fileType = bookFileMime === 'application/epub+zip' ? 'epub' : 'pdf';

    // Upload book file to Cloudinary (raw resource type)
    const bookFileUrl = await uploadToCloudinary(req.files.bookFile[0].buffer, {
        folder: 'free-library/books',
        resource_type: 'raw',
    });

    // Build book document
    const tags = req.body.tags
        ? req.body.tags.split(',').map(t => t.trim()).filter(Boolean)
        : [];

    const book = await Book.create({
        title:       req.body.title,
        description: req.body.description,
        category:    req.body.category,
        tags,
        isPremium:   req.body.isPremium === 'true',
        price:       Number(req.body.price) || 0,
        coverImage:  coverImageUrl,
        fileUrl:     bookFileUrl,
        fileType,
        author:      req.user.id,
    });

    res.status(201).json({ success: true, data: book });
};

module.exports = { getBooks, getBook, createBook };
