require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const itemsRouter = require("./routes/items");

const app = express();

app.use(express.json());
app.use("/api/items", itemsRouter);

app.use((req, res) => {
  res.status(404).json({
    sukses: false,
    pesan: "Endpoint tidak ditemukan"
  });
});

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB terhubung");
    app.listen(PORT, () => {
      console.log(`Server berjalan di http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error("Gagal koneksi MongoDB:", err.message);
    process.exit(1);
  });