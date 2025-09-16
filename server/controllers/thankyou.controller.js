const ThankYou = require("../models/ThankyouSticker");

exports.createThankYou = async (req, res) => {
  try {
    const thankYou = await ThankYou.create(req.body);
    res.status(201).json(thankYou);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getThankYous = async (req, res) => {
  try {
    const stickers = await ThankYou.find().sort({ createdAt: -1 });
    res.json(stickers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getThankYouById = async (req, res) => {
  try {
    const thankYou = await ThankYou.findById(req.params.id);
    if (!thankYou)
      return res.status(404).json({ message: "Thank You sticker not found" });
    res.json(thankYou);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateThankYou = async (req, res) => {
  try {
    const thankYou = await ThankYou.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!thankYou)
      return res.status(404).json({ message: "Thank You sticker not found" });
    res.json(thankYou);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteThankYou = async (req, res) => {
  try {
    const thankYou = await ThankYou.findByIdAndDelete(req.params.id);
    if (!thankYou)
      return res.status(404).json({ message: "Thank You sticker not found" });
    res.json({ message: "Thank You sticker deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
