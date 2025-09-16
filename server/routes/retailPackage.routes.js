const express = require("express");
const {
  createRetailPackage,
  getRetailPackages,
  getRetailPackageById,
  updateRetailPackage,
  deleteRetailPackage,
} = require("../controllers/retailPackage.controller");

const router = express.Router();

router.post("/", createRetailPackage);
router.get("/", getRetailPackages);
router.get("/:id", getRetailPackageById);
router.put("/:id", updateRetailPackage);
router.delete("/:id", deleteRetailPackage);

module.exports = router;
