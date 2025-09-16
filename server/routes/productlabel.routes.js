const express = require("express");
const {
  createLabel,
  getLabels,
  getLabelById,
  updateLabel,
  deleteLabel,
} = require("../controllers/productlabels.controller");

const router = express.Router();

router.post("/", createLabel);
router.get("/", getLabels);
router.get("/:id", getLabelById);
router.put("/:id", updateLabel);
router.delete("/:id", deleteLabel);

module.exports = router;
