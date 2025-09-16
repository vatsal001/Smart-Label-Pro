const express = require("express");
const {
  createBarcode,
  getBarcodes,
  getBarcodeById,
  updateBarcode,
  deleteBarcode,
} = require("../controllers/barcode.controller");

const router = express.Router();


router.post("/", createBarcode);        
router.get("/", getBarcodes);           
router.get("/:id", getBarcodeById);     
router.put("/:id", updateBarcode);      
router.delete("/:id", deleteBarcode);   

module.exports = router;
