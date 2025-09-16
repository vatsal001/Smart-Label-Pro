const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/orders", require("./routes/order.routes"));
app.use("/api/admin", require("./routes/admin.routes"));
app.use("/api/pricing", require("./routes/pricing.routes"));
app.use("/api/productlabels", require("./routes/productlabel.routes"));
app.use("/api/barcodes", require("./routes/barcode.routes"));
app.use("/api/roll-labels", require("./routes/rolllabel.routes"));
app.use("/api/thankyou", require("./routes/thankyou.routes"));
app.use("/api/canvas-prints", require("./routes/canvasprint.routes"));
app.use("/api/decals", require("./routes/decals.routes"));
app.use("/api/desktop-easels", require("./routes/desktopeasel.routes"));
app.use("/api/pullup-banners", require("./routes/pullupbanner.routes"));
app.use("/api/signs", require("./routes/signbanner.routes"));
app.use("/api/vinyl-banners", require("./routes/vinylbanner.routes"));
app.use("/api/perforated-vinyls", require("./routes/vinylbanner.routes"));
app.use("/api/posters", require("./routes/posters.routes"));



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;
