const Barcode = require("../models/Barcodes");

exports.createBarcode = async (req, res) => {
  try {
    const barcode = await Barcode.create(req.body);
    res.status(201).json(barcode);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getBarcodes = async (req, res) => {
  try {
    const barcodes = await Barcode.find().sort({ createdAt: -1 });
    res.json(barcodes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getBarcodeById = async (req, res) => {
  try {
    const barcode = await Barcode.findById(req.params.id);
    if (!barcode) return res.status(404).json({ message: "Barcode not found" });
    res.json(barcode);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateBarcode = async (req, res) => {
  try {
    const barcode = await Barcode.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!barcode) return res.status(404).json({ message: "Barcode not found" });
    res.json(barcode);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteBarcode = async (req, res) => {
  try {
    const barcode = await Barcode.findByIdAndDelete(req.params.id);
    if (!barcode) return res.status(404).json({ message: "Barcode not found" });
    res.json({ message: "Barcode deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
