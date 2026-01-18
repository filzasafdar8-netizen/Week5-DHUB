const express = require("express");
const csrf = require("csurf");
const cookieParser = require("cookie-parser");

const app = express();

// Middlewares
app.use(express.json());
app.use(cookieParser());

// CSRF Protection middleware
const csrfProtection = csrf({ cookie: true });

// Test route
app.get("/", (req, res) => {
  res.send("Week 5 CSRF Demo Running");
});

// Get CSRF Token
app.get("/get-token", csrfProtection, (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

// Protected POST route
app.post("/submit", csrfProtection, (req, res) => {
  res.json({ message: "CSRF token valid ✅ Request accepted" });
});

app.listen(3000, () => {
  console.log("Week 5 Server running on port 3000");
});