const Label = require("../models/ProdcutLabels");

exports.createLabel = async (req, res) => {
  try {
    const label = await Label.create(req.body);
    res.status(201).json(label);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getLabels = async (req, res) => {
  try {
    const labels = await Label.find().sort({ createdAt: -1 });
    res.json(labels);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getLabelById = async (req, res) => {
  try {
    const label = await Label.findById(req.params.id);
    if (!label) return res.status(404).json({ message: "Label not found" });
    res.json(label);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateLabel = async (req, res) => {
  try {
    const label = await Label.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!label) return res.status(404).json({ message: "Label not found" });
    res.json(label);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteLabel = async (req, res) => {
  try {
    const label = await Label.findByIdAndDelete(req.params.id);
    if (!label) return res.status(404).json({ message: "Label not found" });
    res.json({ message: "Label deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
