const PerforatedVinyl = require("../models/MarketingMaterials/PerforatedVinyl");

exports.createPerforatedVinyl = async (req, res) => {
  try {
    const vinyl = await PerforatedVinyl.create(req.body);
    res.status(201).json(vinyl);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getPerforatedVinyls = async (req, res) => {
  try {
    const vinyls = await PerforatedVinyl.find().sort({ createdAt: -1 });
    res.json(vinyls);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPerforatedVinylById = async (req, res) => {
  try {
    const vinyl = await PerforatedVinyl.findById(req.params.id);
    if (!vinyl)
      return res.status(404).json({ message: "Perforated vinyl not found" });
    res.json(vinyl);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatePerforatedVinyl = async (req, res) => {
  try {
    const vinyl = await PerforatedVinyl.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!vinyl)
      return res.status(404).json({ message: "Perforated vinyl not found" });
    res.json(vinyl);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deletePerforatedVinyl = async (req, res) => {
  try {
    const vinyl = await PerforatedVinyl.findByIdAndDelete(req.params.id);
    if (!vinyl)
      return res.status(404).json({ message: "Perforated vinyl not found" });
    res.json({ message: "Perforated vinyl deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
