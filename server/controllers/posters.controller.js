const Posters = require("../models/MarketingMaterials/Posters");

exports.createPoster = async (req, res) => {
  try {
    const poster = await Posters.create(req.body);
    res.status(201).json(poster);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getPosters = async (req, res) => {
  try {
    const posters = await Posters.find().sort({ createdAt: -1 });
    res.json(posters);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPosterById = async (req, res) => {
  try {
    const poster = await Posters.findById(req.params.id);
    if (!poster) return res.status(404).json({ message: "Poster not found" });
    res.json(poster);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatePoster = async (req, res) => {
  try {
    const poster = await Posters.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!poster) return res.status(404).json({ message: "Poster not found" });
    res.json(poster);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deletePoster = async (req, res) => {
  try {
    const poster = await Posters.findByIdAndDelete(req.params.id);
    if (!poster) return res.status(404).json({ message: "Poster not found" });
    res.json({ message: "Poster deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
