const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { Readable } = require('stream');

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key:    process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Use memory storage — files go into req.file.buffer
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    if (file.fieldname === 'coverImage') {
        if (!file.mimetype.startsWith('image/')) {
            return cb(new Error('Cover image must be an image file (PNG, JPG, WebP)'), false);
        }
    }
    if (file.fieldname === 'bookFile') {
        const allowed = ['application/pdf', 'application/epub+zip'];
        if (!allowed.includes(file.mimetype)) {
            return cb(new Error('Book file must be a PDF or ePub'), false);
        }
    }
    cb(null, true);
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 50 * 1024 * 1024, // 50 MB
    },
});

/**
 * Upload a buffer to Cloudinary and return the secure URL.
 * @param {Buffer} buffer
 * @param {object} options  – Cloudinary upload options (folder, resource_type, etc.)
 * @returns {Promise<string>} secure_url
 */
const uploadToCloudinary = (buffer, options = {}) => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(options, (error, result) => {
            if (error) return reject(error);
            resolve(result.secure_url);
        });

        const readable = new Readable();
        readable.push(buffer);
        readable.push(null);
        readable.pipe(uploadStream);
    });
};

module.exports = { upload, uploadToCloudinary };
