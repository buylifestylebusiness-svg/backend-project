const express = require("express");
const cors = require("cors");

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ PRODUCTS API (FIXED JSON)
app.get("/products", (req, res) => {
  res.json([
    { id: 1, name: "Netflix", price: 99 },
    { id: 2, name: "Prime", price: 79 },
    { id: 3, name: "Hotstar", price: 59 }
  ]);
});

// ✅ LOGIN API
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username && password) {
    res.send("Login success");
  } else {
    res.send("Invalid credentials");
  }
});

// ✅ ORDER API
app.post("/order", (req, res) => {
  const { cart } = req.body;

  if (cart && cart.length > 0) {
    res.send("Order saved successfully");
  } else {
    res.send("Cart empty");
  }
});

// ✅ PORT FIX (IMPORTANT FOR RENDER)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});