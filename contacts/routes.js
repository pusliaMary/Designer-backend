const express = require('express');
const router = express.Router();
const { authenticate } = require('../auth/auth.middleware');
const { saveContacts, updateContacts, getContacts, deleteContact } = require('./controller');
const createStorage = require('../file/uploadMiddleware');

const upload = createStorage('uploads');

router.get('/contacts', getContacts);
router.post('/contacts', authenticate, upload.single('image', 1), saveContacts);
router.put('/contacts', authenticate, upload.single('image', 1), updateContacts);
router.delete('/contacts', deleteContact);

module.exports = router;