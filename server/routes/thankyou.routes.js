const express = require("express");
const {
  createThankYou,
  getThankYous,
  getThankYouById,
  updateThankYou,
  deleteThankYou,
} = require("../controllers/thankyou.controller");

const router = express.Router();

router.post("/", createThankYou);
router.get("/", getThankYous);
router.get("/:id", getThankYouById);
router.put("/:id", updateThankYou);
router.delete("/:id", deleteThankYou);

module.exports = router;