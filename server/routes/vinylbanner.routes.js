const express = require("express");
const {
  createVinylBanner,
  getVinylBanners,
  getVinylBannerById,
  updateVinylBanner,
  deleteVinylBanner,
} = require("../controllers/vinylBanners.controller");

const router = express.Router();

router.post("/", createVinylBanner);
router.get("/", getVinylBanners);
router.get("/:id", getVinylBannerById);
router.put("/:id", updateVinylBanner);
router.delete("/:id", deleteVinylBanner);

module.exports = router;
