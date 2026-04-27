const express = require("express");
const cors = require("cors");

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mock user database
const MOCK_USERS = [
  { email: "user@netflix.com", password: "password123", name: "John Doe" },
  { email: "test@example.com", password: "test1234", name: "Jane Smith" },
  { email: "admin@netflix.com", password: "admin123", name: "Admin User" },
];

// POST /api/login
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required.",
    });
  }

  const user = MOCK_USERS.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Incorrect email or password.",
    });
  }

  const token = Buffer.from(`${user.email}:${Date.now()}`).toString("base64");

  return res.status(200).json({
    success: true,
    message: "Login successful!",
    token,
    user: { name: user.name, email: user.email },
  });
});


app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});