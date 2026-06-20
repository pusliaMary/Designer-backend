const { Service, Favorite } = require('./model');

module.exports.getServices = async (req, res) => {
    const { lang = "en" } = req.query;
    try {
        const services = await Service.find({ lang });
        const favorite = await Favorite.findOne({ lang })

        res.status(200).json({ services, favorite });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports.getServiceById = async (req, res) => {
    const { id } = req.params;
    try {
        const service = await Service.findById(id);
        if (!service) {
            res.status(404).json({ message: "Review not found" })
        }
        res.status(200).json(service);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports.saveService = async (req, res) => {
    const newService = req.body;
    try {
        const service = await Service.create(newService);
        res.status(200).json(service);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports.updateFavorite = async (req, res) => {
    const { value, lang = "en" } = req.body;

    if (!value || !lang) {
        return res.status(400).json({ error: "Both value and lang are required" });
    }

    try {
        let favorite = await Favorite.findOne({ lang });

        if (!favorite) {
            favorite = await Favorite.create({ value, lang });
        } else {
            favorite.value = value;
            await favorite.save();
        }
        res.status(200).json(favorite);
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
};


module.exports.updateService = async (req, res) => {
    const { id } = req.params;
    const updateData = req.body;
    try {
        const updatedService = await Service.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        );
        if (!updatedService) {
            return res.status(404).json({ error: 'Service not found' });
        }
        res.status(200).json(updatedService);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};


module.exports.deleteService = async (req, res) => {
    const { id } = req.params;
    try {
        const deletedService = await Service.findByIdAndDelete(id);
        if (!deletedService) {
            return res.status(404).json({ error: 'Service not found' });
        }
        res.status(200).json({ message: 'Service deleted successfully' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports.deleteAllServices = async (req, res) => {
    try {
        const result = await Service.deleteMany({});
        res.status(200).json({
            message: 'All services deleted successfully',
            deletedCount: result.deletedCount,
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
