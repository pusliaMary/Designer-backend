const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
    src: { type: String, required: true },
    _id: { type: String, required: true },
});

const beforeAfterSchema = new mongoose.Schema({
    before: [imageSchema],
    after: [imageSchema],
});

const translationSchema = new mongoose.Schema({
    lang: { type: String, required: true, enum: ['en', 'ru'] },
    title: { type: String },
    description: { type: String },
});

const portfolioSchema = new mongoose.Schema({
    category: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        required: false,
    },
    translations: {
        type: [translationSchema],
        default: [],
    },
    images: {
        type: [imageSchema],
        default: [],
    },
    beforeAfterImages: {
        type: [beforeAfterSchema],
        default: [],
    }
}, {
    timestamps: true
})

module.exports = mongoose.model('Portfolio', portfolioSchema);




