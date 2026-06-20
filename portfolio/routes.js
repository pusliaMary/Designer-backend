const express = require('express');
const router = express.Router();
const portfolioController = require('./controller');
const createStorage = require('../file/uploadMiddleware');
const upload = createStorage('uploads');
const { authenticate } = require('../auth/auth.middleware')

router.get('/portfolio', portfolioController.getAllPortfolio);
router.get('/portfolio/:id', authenticate, portfolioController.getByIdPortfolioCard);
router.post('/portfolio', authenticate, upload.any(), portfolioController.createPortfolioCard);
router.put('/portfolio/:id', authenticate, upload.any(), portfolioController.updatePortfolioCard);
router.delete('/portfolio/:id', authenticate, portfolioController.deletePortfolioCard);

module.exports = router;