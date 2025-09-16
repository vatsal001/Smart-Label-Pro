const express = require("express");
const {
  createPullupBanner,
  getPullupBanners,
  getPullupBannerById,
  updatePullupBanner,
  deletePullupBanner,
} = require("../controllers/pullupbanners.controller");

const router = express.Router();

router.post("/", createPullupBanner);
router.get("/", getPullupBanners);
router.get("/:id", getPullupBannerById);
router.put("/:id", updatePullupBanner);
router.delete("/:id", deletePullupBanner);

module.exports = router;
