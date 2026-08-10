const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4000;

app.use(
  cors({
    origin: "http://localhost:3001"
  })
);

app.get("/api/status", (req, res) => {
  res.json({
    application: "NovaCart",
    service: "Backend API",
    status: "running",
    message: "NovaCart frontend successfully connected to the backend"
  });
});

app.listen(PORT, () => {
  console.log(`NovaCart API is running on port ${PORT}`);
});