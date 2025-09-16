const express = require("express");
const {
  createThermalLabel,
  getThermalLabels,
  getThermalLabelById,
  updateThermalLabel,
  deleteThermalLabel,
} = require("../controllers/thermalLabelController");

const router = express.Router();

router.post("/", createThermalLabel);
router.get("/", getThermalLabels);
router.get("/:id", getThermalLabelById);
router.put("/:id", updateThermalLabel);
router.delete("/:id", deleteThermalLabel);

module.exports = router;
