const router = require("express").Router();
const jwt = require("jsonwebtoken");

let users = [];

// REGISTER
router.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  const existing = users.find(u => u.email === email);
  if (existing) return res.status(400).json("Email already exists");

  const user = { id: Date.now(), name, email, password };
  users.push(user);

  res.json(user);
});

// LOGIN
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);
  if (!user) return res.status(400).json("User not found");

  if (user.password !== password)
    return res.status(400).json("Invalid password");

  const token = jwt.sign({ id: user.id }, "supersecretkey");

  res.json({ token, user });
});

module.exports = router;
