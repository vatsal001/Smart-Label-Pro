const express = require("express");
const {
  createDesktopEasel,
  getDesktopEasels,
  getDesktopEaselById,
  updateDesktopEasel,
  deleteDesktopEasel,
} = require("../controllers/desktopEasel.controller");

const router = express.Router();

router.post("/", createDesktopEasel);
router.get("/", getDesktopEasels);
router.get("/:id", getDesktopEaselById);
router.put("/:id", updateDesktopEasel);
router.delete("/:id", deleteDesktopEasel);

module.exports = router;
