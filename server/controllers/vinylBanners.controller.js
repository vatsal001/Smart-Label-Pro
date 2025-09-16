const VinylBanner = require("../models/BannersSigns/VinylBanners");

exports.createVinylBanner = async (req, res) => {
  try {
    const banner = await VinylBanner.create(req.body);
    res.status(201).json(banner);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getVinylBanners = async (req, res) => {
  try {
    const banners = await VinylBanner.find().sort({ createdAt: -1 });
    res.json(banners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getVinylBannerById = async (req, res) => {
  try {
    const banner = await VinylBanner.findById(req.params.id);
    if (!banner)
      return res.status(404).json({ message: "Vinyl banner not found" });
    res.json(banner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateVinylBanner = async (req, res) => {
  try {
    const banner = await VinylBanner.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!banner)
      return res.status(404).json({ message: "Vinyl banner not found" });
    res.json(banner);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteVinylBanner = async (req, res) => {
  try {
    const banner = await VinylBanner.findByIdAndDelete(req.params.id);
    if (!banner)
      return res.status(404).json({ message: "Vinyl banner not found" });
    res.json({ message: "Vinyl banner deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
