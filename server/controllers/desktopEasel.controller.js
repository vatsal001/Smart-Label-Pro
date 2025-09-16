const DesktopEasel = require("../models/BannersSigns/DesktopEasel");

exports.createDesktopEasel = async (req, res) => {
  try {
    const desktopEasel = await DesktopEasel.create(req.body);
    res.status(201).json(desktopEasel);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getDesktopEasels = async (req, res) => {
  try {
    const easels = await DesktopEasel.find().sort({ createdAt: -1 });
    res.json(easels);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDesktopEaselById = async (req, res) => {
  try {
    const easel = await DesktopEasel.findById(req.params.id);
    if (!easel)
      return res.status(404).json({ message: "Desktop easel not found" });
    res.json(easel);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateDesktopEasel = async (req, res) => {
  try {
    const easel = await DesktopEasel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!easel)
      return res.status(404).json({ message: "Desktop easel not found" });
    res.json(easel);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteDesktopEasel = async (req, res) => {
  try {
    const easel = await DesktopEasel.findByIdAndDelete(req.params.id);
    if (!easel)
      return res.status(404).json({ message: "Desktop easel not found" });
    res.json({ message: "Desktop easel deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
