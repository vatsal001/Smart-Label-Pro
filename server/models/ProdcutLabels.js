const mongoose = require("mongoose");

const labelSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    imageUrls: [String],
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    quantity: { type: Number, required: true },
    shape: { type: String, required: true },
    orientation: { type: String, required: true },
    Edges: { type: String, required: true },
    material_type: {type: String, required: true},
    lamination: {type: String, required: true},
    design_adjustment: {type: String, required: true},
    designer: {type: String, required: true},
  },
  { timestamps: true }
);

module.exports = mongoose.model("Label", labelSchema);
