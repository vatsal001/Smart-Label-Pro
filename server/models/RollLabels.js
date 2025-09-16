const mongoose = require("mongoose");

const rollLabelSchema = new mongoose.Schema(
  {
    quantity: { type: Number, required: true },
    face_stock: { type: String, required: true },
    lamination: { type: String, required: true },
    size: { type: Number, required: true },
    unwind_direction: { type: String, required: true },
    delivery_time: { type: String, required: true },
    batch_code: { type: Boolean, required: true },
    hire_designer: { type: Boolean, required: true },
      imageUrls: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("rollLabel", rollLabelSchema);
