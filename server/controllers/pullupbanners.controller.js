const PullupBanner = require("../models/BannersSigns/PullupBanners");

exports.createPullupBanner = async (req, res) => {
  try {
    const banner = await PullupBanner.create(req.body);
    res.status(201).json(banner);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getPullupBanners = async (req, res) => {
  try {
    const banners = await PullupBanner.find().sort({ createdAt: -1 });
    res.json(banners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPullupBannerById = async (req, res) => {
  try {
    const banner = await PullupBanner.findById(req.params.id);
    if (!banner)
      return res.status(404).json({ message: "Pull-up banner not found" });
    res.json(banner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatePullupBanner = async (req, res) => {
  try {
    const banner = await PullupBanner.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!banner)
      return res.status(404).json({ message: "Pull-up banner not found" });
    res.json(banner);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deletePullupBanner = async (req, res) => {
  try {
    const banner = await PullupBanner.findByIdAndDelete(req.params.id);
    if (!banner)
      return res.status(404).json({ message: "Pull-up banner not found" });
    res.json({ message: "Pull-up banner deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
