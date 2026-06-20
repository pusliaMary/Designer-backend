const Review = require('./model');

module.exports.getReviews = async (req, res) => {
    const { lang = "en" } = req.query;
    try {
        const reviews = await Review.find({ lang });
        res.status(200).send(reviews);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
    
};

module.exports.getReviewById = async (req, res) => {
    const { id } = req.params;
    try {
        const review = await Review.findById(id);

        if (!review) {
            res.status(404).json({ message: "Review not found" })
        }
        res.status(200).send(review);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
};

module.exports.saveReview = async (req, res) => {
    const { text, username, lang } = req.body;
    try {
        const newReview = await Review.create({ text, username, lang });
        res.status(200).send(newReview);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
};

module.exports.updateReview = async (req, res) => {
    const { id } = req.params;
    const { text, username, lang } = req.body;
    try {
        const updatedReview = await Review.findByIdAndUpdate(
            id,
            { text, username, lang },
            { new: true }
        );
        if (!updatedReview) {
            return res.status(404).send({ error: 'Review not found' });
        }
        res.status(200).send(updatedReview);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
};

module.exports.deleteReview = async (req, res) => {
    const { id } = req.params;
    try {
        const deletedReview = await Review.findByIdAndDelete(id);
        if (!deletedReview) {
            return res.status(404).send({ error: 'Review not found' });
        }
        res.status(200).send({ message: 'Review deleted successfully' });
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
};

module.exports.deleteAllReviews = async (req, res) => {
    try {
        const result = await Review.deleteMany({});
        res.status(200).send({ message: 'Все отзывы удалены', deletedCount: result.deletedCount });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
};