const express = require("express");
const {
  createSign,
  getSigns,
  getSignById,
  updateSign,
  deleteSign,
} = require("../controllers/signs.controller");

const router = express.Router();

router.post("/", createSign);
router.get("/", getSigns);
router.get("/:id", getSignById);
router.put("/:id", updateSign);
router.delete("/:id", deleteSign);

module.exports = router;
