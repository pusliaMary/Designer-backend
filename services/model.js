const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    price: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    lang: {
        type: String,
        required: true,
        enum: ['en', 'ru']
    }
});

const favoriteSchema = new mongoose.Schema({
    value: {
        type: String,
        default: "6804532dc8cd1cebc4080977",
    },
    lang: {
        type: String,
        required: true,
        enum: ['en', 'ru']
    }
});

const Service = mongoose.model('Service', serviceSchema);
const Favorite = mongoose.model('Favorite', favoriteSchema);

module.exports = { Service, Favorite };