const mongoose = require("mongoose");

const retailSchema = new mongoose.Schema(
  {
    quantity: { type: Number, required: true },
    size: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("retailPackage", retailSchema);
