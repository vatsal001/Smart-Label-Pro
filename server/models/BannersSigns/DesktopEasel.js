const mongoose = require("mongoose");

const desktopEaselSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    imageUrls: [String],
    size: { type: String, required: true },
    quantity: {type: String, required:true},
    orientation: { type: String, required: true },
    delivery_time: {type: String, required: true},
    finish: { type: String, required: true },
    lamination: { type: String, required: true },
    designer: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("desktopEasel2", desktopEaselSchema);
