const RetailPackage = require("../models/RetailPackageSeal");

exports.createRetailPackage = async (req, res) => {
  try {
    const retailPackage = await RetailPackage.create(req.body);
    res.status(201).json(retailPackage);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getRetailPackages = async (req, res) => {
  try {
    const packages = await RetailPackage.find().sort({ createdAt: -1 });
    res.json(packages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRetailPackageById = async (req, res) => {
  try {
    const retailPackage = await RetailPackage.findById(req.params.id);
    if (!retailPackage)
      return res.status(404).json({ message: "Retail package not found" });
    res.json(retailPackage);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateRetailPackage = async (req, res) => {
  try {
    const retailPackage = await RetailPackage.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!retailPackage)
      return res.status(404).json({ message: "Retail package not found" });
    res.json(retailPackage);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteRetailPackage = async (req, res) => {
  try {
    const retailPackage = await RetailPackage.findByIdAndDelete(req.params.id);
    if (!retailPackage)
      return res.status(404).json({ message: "Retail package not found" });
    res.json({ message: "Retail package deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
