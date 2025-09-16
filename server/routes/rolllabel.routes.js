const express = require("express");
const {
  createRollLabel,
  getRollLabels,
  getRollLabelById,
  updateRollLabel,
  deleteRollLabel,
} = require("../controllers/rolllabel.controller");

const router = express.Router();

router.post("/", createRollLabel);
router.get("/", getRollLabels);
router.get("/:id", getRollLabelById);
router.put("/:id", updateRollLabel);
router.delete("/:id", deleteRollLabel);

module.exports = router;
