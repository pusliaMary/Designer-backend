const { saveFile, deleteFile } = require('../file/upload');
const Contacts = require('./model');
const crypto = require('crypto');

module.exports = {
    getContacts: async (req, res) => {
        try {
            const contacts = await Contacts.findOne().lean();
            res.status(200).json(contacts);
        } catch (error) {
            console.error('Error fetching contacts:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    },

    saveContacts: async (req, res) => {
        try {
            const { email, phone, facebook, instagram } = req.body;
            let imageData;

            if (!req.file) {
                return res.status(400).json({ message: 'Image is required' });
            }

            try {
                const existing = await Contacts.findOne();
                if (existing?.image?.src) {
                    deleteFile(existing.image.src);
                }
                const imagePath = await saveFile(req.file);

                imageData = {
                    src: imagePath,
                    _id: crypto.randomBytes(8).toString('hex')
                };
            } catch (fileError) {
                console.error('File processing error:', fileError);
                return res.status(400).json({ message: 'Failed to process image' });
            }

            const contact = new Contacts({
                image: imageData,
                email,
                phone,
                facebook,
                instagram
            });

            await contact.save();

            res.status(200).json(contact);
        } catch (error) {
            console.error('Error saving contacts:', error);
            if (req.file) deleteFile(req.file.path);
            res.status(500).json({
                message: 'Failed to save contacts',
                error: error.message
            });
        }
    },


    updateContacts: async (req, res) => {
        try {
            const { email, phone, facebook, instagram } = req.body;
            const updateData = {};
            let imageData;

            const existingContacts = await Contacts.findOne();
            if (!existingContacts) {
                return res.status(404).json({ message: 'Contacts not found' });
            }
            if (req.file) {
                try {
                    if (existingContacts.image?.src) {
                        deleteFile(existingContacts.image.src);
                    }
                    const imagePath = await saveFile(req.file);

                    imageData = {
                        src: imagePath,
                        _id: crypto.randomBytes(8).toString('hex')
                    };
                    updateData.image = imageData;
                } catch (fileError) {
                    console.error('File processing error:', fileError);
                    return res.status(400).json({ message: 'Failed to process image' });
                }
            }

            if (email !== undefined) updateData.email = email;
            if (phone !== undefined) updateData.phone = phone;
            if (facebook !== undefined) updateData.facebook = facebook;
            if (instagram !== undefined) updateData.instagram = instagram;


            if (Object.keys(updateData).length === 0) {
                return res.status(400).json({ message: 'No data to update' });
            }

            const updatedContacts = await Contacts.findOneAndUpdate(
                {},
                { $set: updateData },
                { new: true }
            );
            res.status(200).json(updatedContacts);
        } catch (error) {
            console.error('Error updating contacts:', error);
            if (req.file) deleteFile(req.file.path);
            res.status(500).json({
                message: 'Failed to update contacts',
                error: error.message
            });
        }
    },

    deleteContact: async (req, res) => {
        try {
            const contact = await Contacts.findOne();

            if (!contact) {
                return res.status(404).json({ message: 'Контакт не найден' });
            }

            if (contact.image?.src) {
                deleteFile(contact.image.src);
            }

            await Contacts.findOneAndDelete();

            res.status(200).json({ message: 'Контакт успешно удален' });
        } catch (error) {
            console.error('Ошибка при удалении контакта:', error);
            res.status(500).json({ message: 'Ошибка при удалении контакта', error: error.message });
        }
    }
};