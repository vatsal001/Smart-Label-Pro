const mongoose = require("mongoose");

const vinylBanners = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    imageUrls: [String],
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    quantity: { type: Number, required: true },
    grommets: { type: String, required: true },
    delivery_time: { type: String, required: true },
    material_type: {type: String, required: true},
    designer: {type: String, required: true},
  },
  { timestamps: true }
);

module.exports = mongoose.model("VinylBanners2", vinylBanners);
