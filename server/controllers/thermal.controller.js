const ThermalLabel = require("../models/ThermalLabels");

exports.createThermalLabel = async (req, res) => {
  try {
    const thermalLabel = await ThermalLabel.create(req.body);
    res.status(201).json(thermalLabel);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getThermalLabels = async (req, res) => {
  try {
    const labels = await ThermalLabel.find().sort({ createdAt: -1 });
    res.json(labels);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getThermalLabelById = async (req, res) => {
  try {
    const label = await ThermalLabel.findById(req.params.id);
    if (!label)
      return res.status(404).json({ message: "Thermal label not found" });
    res.json(label);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateThermalLabel = async (req, res) => {
  try {
    const label = await ThermalLabel.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );
    if (!label)
      return res.status(404).json({ message: "Thermal label not found" });
    res.json(label);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteThermalLabel = async (req, res) => {
  try {
    const label = await ThermalLabel.findByIdAndDelete(req.params.id);
    if (!label)
      return res.status(404).json({ message: "Thermal label not found" });
    res.json({ message: "Thermal label deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
