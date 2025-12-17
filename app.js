const express = require("express");
const app = express();

const PLATFORM = process.env.PLATFORM || "Local Machine";

app.get("/", (req, res) => {
  res.send(`
    <h1>Cloud Deployment Demo</h1>
    <p>Running on: <strong>${PLATFORM}</strong></p>
    <p>Date & Time: ${new Date().toString()}</p>
  `);
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Listening on ${PORT}`));
