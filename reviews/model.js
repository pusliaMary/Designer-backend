const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true,
    },
    username: {
        type: String,
        required: true,
    },
    lang: {
        type: String,
        required: true,
        enum: ['en', 'ru']
    }
});

module.exports = mongoose.model('Review', reviewSchema);