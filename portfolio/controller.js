const Portfolio = require('./model');
const crypto = require('crypto');
const { saveFile, deleteFile } = require('../file/upload');

const filterValidImages = (images, deletedIds) => {
    return images.filter(img => {
        if (deletedIds.includes(img._id)) {
            deleteFile(img.src);
            return false;
        }
        return true;
    });
}

class PortfolioController {
    async getAllPortfolio(req, res) {
        const { lang = "en", isAuth = "false", limit, category } = req.query;

        try {
            const limitValue = Math.max(1, parseInt(limit, 10) || 3);

            const query = {};
            if (category) {
                query.category = category;
            }
            const totalCount = await Portfolio.countDocuments(query);
                        const portfolios = await Portfolio
                .find(query)
                .sort({ createdAt: -1 })
                .limit(limitValue);

            const filteredPortfolios = portfolios.map(portfolio => {
                const result = {
                    _id: portfolio._id,
                    category: portfolio.category,
                    type: portfolio.type,
                    images: portfolio.images,
                    beforeAfterImages: portfolio.beforeAfterImages,
                    createdAt: portfolio.createdAt,
                };

                if (lang) {
                    const translation = portfolio.translations.find(t => t.lang === lang);
                    if (translation) {
                        result.title = translation.title;
                        result.description = translation.description;
                    }
                } else {
                    result.translations = portfolio.translations;
                }

                if (portfolio.type === 'redesign' && isAuth === 'false') {
                    const firstSection = portfolio.beforeAfterImages?.[0];
                    result.cover = firstSection || portfolio.images[0];
                } else {
                    result.cover = portfolio.images[0];
                }

                const enTranslation = portfolio.translations.find(t => t.lang === 'en');
                if (enTranslation) {
                    result.adminTitle = enTranslation.title;
                }
                return result;
            })

            res.json({
                totalCount,
                items: filteredPortfolios
            });

        } catch (error) {
            res.status(500).json({ error: 'Ошибка сервера' });
        }
    }

    async getByIdPortfolioCard(req, res) {
        try {
            const portfolio = await Portfolio.findById(req.params.id);
            if (!portfolio) {
                return res.status(404).json({ error: 'Portfolio not found' });
            }
            res.status(200).json(portfolio);
        } catch (err) {
            res.status(500).json({ error: 'Failed to fetch portfolio' });
        }
    }

    async createPortfolioCard(req, res) {
        try {
            const { category, type, translations } = req.body;


            const images = await Promise.all(
                req.files
                    .filter(file => file.fieldname === 'images')
                    .map(async file => ({
                        _id: crypto.randomUUID(),
                        src: await saveFile(file),
                    }))
            );

            const beforeAfterSections = [];

            for (const file of req.files) {
                const match = file.fieldname.match(/^(before|after)_(\d+)$/);
                if (match) {
                    const [, type, index] = match;
                    if (!beforeAfterSections[index]) {
                        beforeAfterSections[index] = { before: [], after: [] };
                    }
                    const saved = await saveFile(file);
                    beforeAfterSections[index][type].push({
                        _id: crypto.randomUUID(),
                        src: saved,
                    });
                }
            }

            const portfolio = await Portfolio.create({
                category,
                type,
                translations: JSON.parse(translations),
                images,
                beforeAfterImages: beforeAfterSections,
            });

            res.status(200).json(portfolio);
        } catch (err) {
            console.error('Create portfolio error:', err);
            res.status(500).json({ error: 'Failed to create portfolio' });
        }
    }

    async updatePortfolioCard(req, res) {
        try {
            const { category, type, translations, deletedImageIds } = req.body;
            const portfolio = await Portfolio.findById(req.params.id);

            if (!portfolio) {
                return res.status(404).json({ error: 'Portfolio not found' });
            }

            const deletedImages = JSON.parse(deletedImageIds || '[]');

            portfolio.images = filterValidImages(portfolio.images, deletedImages);

            portfolio.beforeAfterImages = portfolio.beforeAfterImages
                .map(section => ({
                    before: filterValidImages(section.before, deletedImages),
                    after: filterValidImages(section.after, deletedImages),
                }))
                .filter(section => section.before.length === 1 && section.after.length === 1);

            const newImages = req.files.filter(file => file.fieldname === 'images');
            if (newImages.length > 0) {
                const newImageObjects = await Promise.all(
                    newImages.map(async file => ({
                        _id: crypto.randomUUID(),
                        src: await saveFile(file),
                    }))
                );
                portfolio.images.push(...newImageObjects);
            }

            for (const file of req.files) {
                const match = file.fieldname.match(/^(before|after)_(\d+)$/);
                if (!match) continue;

                const [, sectionType, indexStr] = match;
                const index = parseInt(indexStr, 10);

                if (!portfolio.beforeAfterImages[index]) {
                    portfolio.beforeAfterImages[index] = { before: [], after: [] };
                }

                const savedPath = await saveFile(file);
                portfolio.beforeAfterImages[index][sectionType].push({
                    _id: crypto.randomUUID(),
                    src: savedPath,
                });
            }

            portfolio.beforeAfterImages = portfolio.beforeAfterImages
                .filter(section => section.before.length === 1 && section.after.length === 1);

            portfolio.category = category;
            portfolio.type = type;
            portfolio.translations = JSON.parse(translations);

            const updated = await portfolio.save();
            res.status(200).json(updated);
        } catch (err) {
            console.error('Update error:', err);
            res.status(500).json({ error: 'Failed to update portfolio' });
        }
    }


    async deletePortfolioCard(req, res) {
        try {
            const portfolio = await Portfolio.findById(req.params.id);

            if (!portfolio) {
                return res.status(404).json({ error: 'Portfolio not found' });
            }

            await Promise.all(
                portfolio.images.map(img => deleteFile(img.src))
            );

            const allBeforeAfter = portfolio.beforeAfterImages.flatMap(section => [
                ...section.before,
                ...section.after
            ]);

            await Promise.all(
                allBeforeAfter.map(img => deleteFile(img.src))
            );


            await Portfolio.findByIdAndDelete(req.params.id);
            res.status(200).json({
                success: true,
                message: 'Portfolio successfully deleted',
                deletedPortfolio: portfolio
            });
        } catch (err) {
            res.status(500).json({ error: 'Failed to delete portfolio' });
        }
    }
}

module.exports = new PortfolioController();