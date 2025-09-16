const Signs = require("../models/BannersSigns/Signs");

exports.createSign = async (req, res) => {
  try {
    const sign = await Signs.create(req.body);
    res.status(201).json(sign);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getSigns = async (req, res) => {
  try {
    const signs = await Signs.find().sort({ createdAt: -1 });
    res.json(signs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSignById = async (req, res) => {
  try {
    const sign = await Signs.findById(req.params.id);
    if (!sign) return res.status(404).json({ message: "Sign not found" });
    res.json(sign);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateSign = async (req, res) => {
  try {
    const sign = await Signs.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!sign) return res.status(404).json({ message: "Sign not found" });
    res.json(sign);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteSign = async (req, res) => {
  try {
    const sign = await Signs.findByIdAndDelete(req.params.id);
    if (!sign) return res.status(404).json({ message: "Sign not found" });
    res.json({ message: "Sign deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
