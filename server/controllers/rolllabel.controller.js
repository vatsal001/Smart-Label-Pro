const RollLabel = require("../models/RollLabels");

exports.createRollLabel = async (req, res) => {
  try {
    const rollLabel = await RollLabel.create(req.body);
    res.status(201).json(rollLabel);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getRollLabels = async (req, res) => {
  try {
    const rollLabels = await RollLabel.find().sort({ createdAt: -1 });
    res.json(rollLabels);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRollLabelById = async (req, res) => {
  try {
    const rollLabel = await RollLabel.findById(req.params.id);
    if (!rollLabel)
      return res.status(404).json({ message: "Roll label not found" });
    res.json(rollLabel);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateRollLabel = async (req, res) => {
  try {
    const rollLabel = await RollLabel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!rollLabel)
      return res.status(404).json({ message: "Roll label not found" });
    res.json(rollLabel);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteRollLabel = async (req, res) => {
  try {
    const rollLabel = await RollLabel.findByIdAndDelete(req.params.id);
    if (!rollLabel)
      return res.status(404).json({ message: "Roll label not found" });
    res.json({ message: "Roll label deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
