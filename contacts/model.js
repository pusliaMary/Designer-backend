const mongoose = require('mongoose')

const contactsSchema = new mongoose.Schema(
    {
        image: {
            src: { type: String, required: true },
            _id: { type: String, required: true },
        },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        facebook: { type: String, required: true },
        instagram: { type: String, required: true },
    }
)

module.exports = mongoose.model(`Contacts`, contactsSchema)