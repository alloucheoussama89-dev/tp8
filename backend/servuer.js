const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 1️⃣ Connexion MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/tp6", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("📌 MongoDB connecté"))
  .catch(err => console.log(err));

// 2️⃣ Schéma + Modèle
const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
});

const Product = mongoose.model("Product", ProductSchema);

// 3️⃣ ROUTES CRUD

// ➤ CREATE
app.post("/products", async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

// ➤ READ (ALL)
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// ➤ READ ONE
app.get("/products/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});

// ➤ UPDATE
app.put("/products/:id", async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// ➤ DELETE
app.delete("/products/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
});

// Start server
app.listen(5000, () => console.log("🚀 Serveur backend démarré sur port 5000"));
