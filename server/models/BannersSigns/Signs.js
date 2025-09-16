const mongoose = require("mongoose");

const signsSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    imageUrls: [String],
    size: { type: String, required: true },
    printSlides: { type: Number, required: true },
    quantity: { type: Number, required: true },
    material: { type: String, required: true },
    drill_holes: { type: String, required: true },
    material_thickness: { type: String, required: true },
    lamination: { type: String, required: true },
    delivery_time: { type: String, required: true },
    designer: { type: Boolean, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("signsSchema", signsSchema);
