// BE/app.js (ESM)

import "dotenv/config";
import express from "express";
import authRoutes from "./routes/auth.js";
import db from "./models/index.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server Backend Login berjalan!");
});

app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 3000;

// Tes koneksi database dan sinkronisasi model
db.sequelize
  .sync()
  .then(() => {
    console.log("Sinkronisasi database berhasil.");
    app.listen(PORT, () => {
      console.log(`Server berjalan di http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Gagal terhubung ke database:", err);
  });
