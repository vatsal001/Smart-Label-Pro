const mongoose = require("mongoose");

const perforatedVinylSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    imageUrls: [String],
    height: { type: Number, required: true },
    width: { type: Number, required: true },
    quantity: { type: Number, required: true },
    designer: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("perforatedVinyl", perforatedVinylSchema);
