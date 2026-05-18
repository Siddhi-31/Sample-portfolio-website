const express = require("express");
const router = express.Router();

// POST contact form submission
router.post("/", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Please provide name, email, and message.",
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: "Invalid email address." });
  }

  // In production, plug in Nodemailer / SendGrid here
  console.log(`📩 New message from ${name} <${email}>: ${message}`);

  res.status(200).json({
    success: true,
    message: `Thanks ${name}, your message has been received!`,
  });
});

module.exports = router;
