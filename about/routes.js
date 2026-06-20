const express = require('express');
const router = express.Router();
const { getAbout, saveAbout, updateAbout, deleteAbout } = require('./controller')
const createStorage = require('../file/uploadMiddleware');
const upload = createStorage('uploads');
const { authenticate } = require('../auth/auth.middleware');

router.get('/about', getAbout)
router.post('/about', authenticate, upload.single('image', 1), saveAbout)
router.put('/about', authenticate, upload.single('image', 1), updateAbout)
router.delete('/about', deleteAbout)

module.exports = router
