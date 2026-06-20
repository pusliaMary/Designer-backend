const express = require('express')
const {
	getReviews,
	saveReview,
	updateReview,
	deleteReview,
	deleteAllReviews,
	getReviewById,
} = require('./controller')
const router = express.Router()
const { authenticate } = require('../auth/auth.middleware')

router.get('/reviews', getReviews)
router.get('/reviews/:id', authenticate, getReviewById)
router.post('/reviews', authenticate, saveReview)
router.put('/reviews/:id', authenticate, updateReview)
router.delete('/reviews/:id', authenticate, deleteReview)
router.delete('/reviews', deleteAllReviews)


module.exports = router
