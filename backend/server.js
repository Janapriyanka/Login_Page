const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Allow requests from localhost (dev) and all origins (production)
app.use(cors({
  origin: function(origin, callback) {
    const allowedOrigins = [
      "http://localhost:5173",
      "http://localhost:3000",
      process.env.FRONTEND_URL
    ].filter(Boolean);
    
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, true); // For production, allow all origins temporarily
    }
  }
}));
app.use(express.json());

// Mock user database
const MOCK_USERS = [
  { email: "user@netflix.com", password: "password123", name: "John Doe" },
  { email: "test@example.com", password: "test1234", name: "Jane Smith" },
  { email: "admin@netflix.com", password: "admin123", name: "Admin User" },
];

app.get("/", (req, res) => {
  res.json({ status: "✅ Netflix Login API is running!" });
});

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

  // Simulate a session token
  const token = Buffer.from(`${user.email}:${Date.now()}`).toString("base64");

  return res.status(200).json({
    success: true,
    message: "Login successful!",
    token,
    user: { name: user.name, email: user.email },
  });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Netflix Login Backend running at http://localhost:${PORT}`);
  console.log("\n📋 Mock credentials:");
  console.log("   user@netflix.com  / password123");
  console.log("   test@example.com  / test1234");
  console.log("   admin@netflix.com / admin123\n");
});