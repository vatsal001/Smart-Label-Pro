const mongoose = require("mongoose");

const thankyouSchema = new mongoose.Schema(
  {
    quantity: { type: Number, required: true },
    sticker_type: { type: String, required: true },
    description: {type: String, required: true},
      imageUrls: [String],

  },
  { timestamps: true }
);

module.exports = mongoose.model("thankyou", thankyouSchema);
