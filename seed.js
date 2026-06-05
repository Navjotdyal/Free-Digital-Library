require('dotenv').config({ path: './backend/.env' });
const mongoose = require('mongoose');
const Category = require('./backend/models/Category');
const Book = require('./backend/models/Book');
const User = require('./backend/models/User');

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing data
        await Category.deleteMany();
        await Book.deleteMany();
        // Keep users to avoid auth issues during dev

        // Create Categories
        const categories = await Category.create([
            { name: 'Technology', description: 'Everything about tech' },
            { name: 'Science Fiction', description: 'Explore the future' },
            { name: 'Business', description: 'Grow your empire' },
            { name: 'Philosophy', description: 'Deep thoughts' },
            { name: 'Self Help', description: 'Improve yourself' }
        ]);

        console.log('Categories created');

        // Get an existing user (assuming you registered one)
        let user = await User.findOne({ role: 'writer' });
        if (!user) {
            user = await User.create({
                name: 'System Writer',
                email: 'writer@test.com',
                password: 'password123',
                role: 'writer'
            });
        }

        // Create Books
        await Book.create([
            {
                title: 'The Future of AI',
                author: user._id,
                description: 'A deep dive into artificial intelligence and its impact on society.',
                coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
                fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
                fileType: 'pdf',
                category: categories[0]._id,
                tags: ['AI', 'Tech', 'Future'],
                viewCount: 1250,
                downloadCount: 450,
                averageRating: 4.8
            },
            {
                title: 'Space Odyssey',
                author: user._id,
                description: 'An epic journey across the cosmos.',
                coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
                fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
                fileType: 'pdf',
                category: categories[1]._id,
                tags: ['Sci-Fi', 'Space', 'Epic'],
                viewCount: 3200,
                downloadCount: 890,
                averageRating: 4.9
            },
            {
                title: 'Mindset Mastery',
                author: user._id,
                description: 'Master your mind, master your life.',
                coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800',
                fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
                fileType: 'pdf',
                category: categories[4]._id,
                tags: ['Psychology', 'Success'],
                viewCount: 5400,
                downloadCount: 1200,
                averageRating: 4.7
            }
        ]);

        console.log('Books seeded successfully');
        process.exit();
    } catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
};

seedData();
