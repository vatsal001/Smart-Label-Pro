const CanvasPrint = require("../models/BannersSigns/CanvasPrint");

exports.createCanvasPrint = async (req, res) => {
  try {
    const canvasPrint = await CanvasPrint.create(req.body);
    res.status(201).json(canvasPrint);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getCanvasPrints = async (req, res) => {
  try {
    const prints = await CanvasPrint.find().sort({ createdAt: -1 });
    res.json(prints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCanvasPrintById = async (req, res) => {
  try {
    const canvasPrint = await CanvasPrint.findById(req.params.id);
    if (!canvasPrint)
      return res.status(404).json({ message: "Canvas print not found" });
    res.json(canvasPrint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateCanvasPrint = async (req, res) => {
  try {
    const canvasPrint = await CanvasPrint.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!canvasPrint)
      return res.status(404).json({ message: "Canvas print not found" });
    res.json(canvasPrint);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteCanvasPrint = async (req, res) => {
  try {
    const canvasPrint = await CanvasPrint.findByIdAndDelete(req.params.id);
    if (!canvasPrint)
      return res.status(404).json({ message: "Canvas print not found" });
    res.json({ message: "Canvas print deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
