const express = require("express");
const {
  createPerforatedVinyl,
  getPerforatedVinyls,
  getPerforatedVinylById,
  updatePerforatedVinyl,
  deletePerforatedVinyl,
} = require("../controllers/perforatedVinylController");

const router = express.Router();

router.post("/", createPerforatedVinyl);
router.get("/", getPerforatedVinyls);
router.get("/:id", getPerforatedVinylById);
router.put("/:id", updatePerforatedVinyl);
router.delete("/:id", deletePerforatedVinyl);

module.exports = router;
