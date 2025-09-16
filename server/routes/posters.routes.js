const express = require("express");
const {
  createPoster,
  getPosters,
  getPosterById,
  updatePoster,
  deletePoster,
} = require("../controllers/posters.controller");

const router = express.Router();

router.post("/", createPoster);
router.get("/", getPosters);
router.get("/:id", getPosterById);
router.put("/:id", updatePoster);
router.delete("/:id", deletePoster);

module.exports = router;
