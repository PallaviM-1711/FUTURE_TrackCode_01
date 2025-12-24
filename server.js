const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/send", async (req, res) => {
  const { name, email, message } = req.body;

  // Nodemailer transporter using Gmail
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "YOUR_EMAIL@gmail.com", // replace with your email
      pass: "YOUR_APP_PASSWORD"     // generate an app password in Gmail
    }
  });

  try {
    await transporter.sendMail({
      from: `"${name}" <${email}>`,
      to: "YOUR_EMAIL@gmail.com",
      subject: `Portfolio Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    });
    res.send("Message sent successfully!");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error sending message.");
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
