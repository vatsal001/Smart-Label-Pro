const mongoose = require("mongoose");

const barcodeSchema = new mongoose.Schema(
  {
    quantity: { type: Number, required: true },
    sticker_type: { type: String, required: true },
    description: {type: String, required: true},
    size: {type: Number, required:true},
      imageUrls: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Barcode", barcodeSchema);
