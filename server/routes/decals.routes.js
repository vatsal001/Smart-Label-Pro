const express = require("express");
const {
  createDecal,
  getDecals,
  getDecalById,
  updateDecal,
  deleteDecal,
} = require("../controllers/decals.controller");

const router = express.Router();

router.post("/", createDecal);
router.get("/", getDecals);
router.get("/:id", getDecalById);
router.put("/:id", updateDecal);
router.delete("/:id", deleteDecal);

module.exports = router;
