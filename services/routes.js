const express = require('express');
const { getServices, saveService, updateService, deleteService, deleteAllServices, getServiceById, updateFavorite } = require('./controller');
const { authenticate } = require('../auth/auth.middleware');
const router = express.Router();

router.get('/services', getServices);
router.get('/services/:id', authenticate, getServiceById);
router.post('/services', authenticate, saveService);
router.put('/services/favorite', authenticate, updateFavorite);
router.put('/services/:id', authenticate, updateService);
router.delete('/services/:id', authenticate, deleteService);
router.delete('/services', deleteAllServices);

module.exports = router;
