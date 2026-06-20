const mongoose = require('mongoose')

const descriptionText = new mongoose.Schema({
	lang: { type: String, required: true, enum: ['en', 'ru'] },
	text: { type: String, required: true }
});

const aboutSchema = new mongoose.Schema(
	{
		image: {
			src: { type: String, required: true },
			_id: { type: String, required: true },
		},
		description: [descriptionText]
	}
)

module.exports = mongoose.model(`About`, aboutSchema)
