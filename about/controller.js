const { saveFile, deleteFile } = require('../file/upload');
const About = require('./model');
const crypto = require('crypto');

module.exports = {
    getAbout: async (req, res) => {
        const { lang = "en", isAuth = "false" } = req.query;
        try {
            const about = await About.findOne();

            if (!about) {
                return res.json([]);
            }

            let description;

            if (isAuth === "true") {
                description = about.description;
            } else {
                const singleLang = about.description.find(d => d.lang === lang);
                description = singleLang ? singleLang : {};
            }

            res.status(200).json({
                image: about.image,
                description,
            });
        } catch (error) {
            res.status(500).json({ message: 'Server error', error: error.message });
        }
    },
    saveAbout: async (req, res) => {
        try {
            const { translations } = req.body;

            if (req.file) {
                try {
                    const imagePath = await saveFile(req.file);
                    imageData = {
                        src: imagePath,
                        _id: crypto.randomBytes(8).toString('hex')
                    };

                } catch (fileError) {
                    return res.status(400).json({ message: 'Failed to process image' });
                }
            }

            const translationsData = JSON.parse(translations);
            const description = Object.entries(translationsData).map(([lang, text]) => ({
                lang,
                text
            }));

            const about = await About.create({
                image: imageData,
                description
            });

            res.status(200).json(about);
        } catch (error) {
            if (req.file) deleteFile(req.file.path);
            res.status(500).json({
                message: 'Failed to save about section',
                error: error.message
            });
        }
    },

    updateAbout: async (req, res) => {
        try {
            const { translations } = req.body;
            let { image } = req.body;
            const updateData = {};

            const existing = await About.findOne();

            if (req.file) {
                try {
                    if (existing.image?.src) {
                        deleteFile(existing.image.src);
                    }
                    image = {
                        src: await saveFile(req.file),
                        _id: crypto.randomBytes(8).toString('hex')
                    };
                    updateData.image = image;
                } catch (fileError) {
                    return res.status(400).json({ message: 'Failed to process image' });
                }
            }

            if (translations) {
                const parsedTranslations = JSON.parse(translations);
                const updatedTranslations = existing.description.map(item => {
                    const newText = parsedTranslations[item.lang];

                    if (newText) {
                        item.text = newText;
                    }
                    return item;
                });
                updateData.description = updatedTranslations;
            }

            const updatedAbout = await About.findOneAndUpdate(
                {},
                { $set: updateData },
                { new: true }
            );

            res.status(200).json(updatedAbout);
        } catch (error) {
            if (req.file) deleteFile(req.file.path);
            res.status(500).json({
                message: 'Failed to update about section',
                error: error.message
            });
        }
    },

    deleteAbout: async (req, res) => {
        try {
            const existing = await About.findOne();

            if (!existing) {
                return res.status(200).json({ message: 'Nothing to delete' });
            }

            if (existing.image?.src) {
                deleteFile(existing.image.src);
            }

            await About.deleteMany()

            res.status(200).json({ message: 'About section deleted successfully' });
        } catch (error) {
            res.status(500).json({
                message: 'Failed to delete about section',
                error: error.message
            });
        }
    }
};