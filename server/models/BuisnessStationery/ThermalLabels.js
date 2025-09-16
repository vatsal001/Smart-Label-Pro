const mongoose = require("mongoose");

const thermalLabelSchema2 = new mongoose.Schema(
  {
    size: { type: String, required: true },
    quantity: { type: Number, required: true },
    material_type: { type: String, required: true },
    core_size_tt: { type: String, required: true },
    perforated: { type: Boolean, required: true },
    description: { type: String, required: true },
    imageUrls: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("thermalLabel2", thermalLabelSchema2);
