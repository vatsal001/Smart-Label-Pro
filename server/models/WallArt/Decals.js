const mongoose = require("mongoose");

const decalsSchema2 = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    imageUrls: [String],
    width: { type: String, required: true },
    height: { type: String, required: true },
    quantity: { type: Number, required: true },
    colour_options: {type: String, required:true},
    delivery_time: { type: String, required: true },
    designer: { type: Boolean, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("decalsSchema2", decalsSchema2);
