const mongoose = require("mongoose");

const retailSchema2 = new mongoose.Schema(
  {
    quantity: { type: Number, required: true },
    size: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("retailPackage2", retailSchema);
