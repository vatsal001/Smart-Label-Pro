const express = require("express");
const {
  createCanvasPrint,
  getCanvasPrints,
  getCanvasPrintById,
  updateCanvasPrint,
  deleteCanvasPrint,
} = require("../controllers/canvasprint.controller");

const router = express.Router();

router.post("/", createCanvasPrint);
router.get("/", getCanvasPrints);
router.get("/:id", getCanvasPrintById);
router.put("/:id", updateCanvasPrint);
router.delete("/:id", deleteCanvasPrint);

module.exports = router;
