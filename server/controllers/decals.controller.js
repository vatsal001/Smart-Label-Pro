const Decals = require("../models/BannersSigns/Decals");

exports.createDecal = async (req, res) => {
  try {
    const decal = await Decals.create(req.body);
    res.status(201).json(decal);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getDecals = async (req, res) => {
  try {
    const decals = await Decals.find().sort({ createdAt: -1 });
    res.json(decals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDecalById = async (req, res) => {
  try {
    const decal = await Decals.findById(req.params.id);
    if (!decal) return res.status(404).json({ message: "Decal not found" });
    res.json(decal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateDecal = async (req, res) => {
  try {
    const decal = await Decals.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!decal) return res.status(404).json({ message: "Decal not found" });
    res.json(decal);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteDecal = async (req, res) => {
  try {
    const decal = await Decals.findByIdAndDelete(req.params.id);
    if (!decal) return res.status(404).json({ message: "Decal not found" });
    res.json({ message: "Decal deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
