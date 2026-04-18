const express = require("express");
const app = express();

app.use(express.json());

let users = [];
let products = [
  { id: 1, name: "Netflix", price: 99 },
  { id: 2, name: "Prime", price: 79 },
  { id: 3, name: "Hotstar", price: 59 }
];

let orders = [];

// Register
app.post("/register", (req, res) => {
  users.push(req.body);
  res.send("User registered");
});

// Login
app.post("/login", (req, res) => {
  let user = users.find(u => u.username === req.body.username && u.password === req.body.password);
  if (user) res.send("Login success");
  else res.send("Invalid");
});

// Products
app.get("/products", (req, res) => {
  res.json(products);
});

// Order
app.post("/order", (req, res) => {
  orders.push(req.body);
  res.send("Order saved");
});

app.listen(3000, () => console.log("Server running"));
