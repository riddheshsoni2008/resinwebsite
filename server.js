const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express(); // ✅ FIRST CREATE APP
app.use(cors());

// ✅ Serve React Build (IMPORTANT)
app.use(express.static(path.join(__dirname, "dist")));

// ✅ Serve Images Folder
app.use("/images", express.static(path.join(__dirname, "reginimgs")));

// 🔥 CUSTOM PRODUCT NAMES
const productNames = [
  "Golden Memory Frame",
  "Couple Resin Keepsake",
  "Floral Resin Plate",
  "Luxury Resin Wall Art",
  "Personalized Photo Frame",
  "Handcrafted Resin Tray",
  "Elegant Resin Clock",
  "Custom Name Plate",
  "Wedding Memory Frame",
  "Premium Resin Decor",
  "Artistic Resin Frame",
  "Modern Resin Design",
  "Classic Resin Gift",
  "Designer Resin Piece",
];

// ✅ API - Products
app.get("/api/products", (req, res) => {
  const dirPath = path.join(__dirname, "reginimgs");

  if (!fs.existsSync(dirPath)) {
    return res.status(500).json({ error: "Images folder not found" });
  }

  const files = fs.readdirSync(dirPath);

  const products = files.map((file, index) => {
    const cleanName = file
      .replace(/\.[^/.]+$/, "")
      .replace(/[-_]/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());

    return {
      id: index + 1,
      name: productNames[index] || cleanName || `Resin Art ${index + 1}`,
      img: `${req.protocol}://${req.get("host")}/images/${file}`,
    };
  });

  res.json(products);
});

// ✅ React fallback (VERY IMPORTANT)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
