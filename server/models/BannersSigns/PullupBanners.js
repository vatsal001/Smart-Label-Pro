const mongoose = require("mongoose");

const pullupBannerSchema2 = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    imageUrls: [String],
    size: { type: Number, required: true },
    quantity: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("pullupBanner2", pullupBannerSchema2);
