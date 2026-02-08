const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());

app.post("/log", (req, res) => {
  console.log("log body:", req.body);
  res.sendStatus(200);
});

app.use(express.static(path.join(__dirname, "build")));

app.get(/.*/, (req, res) =>
  res.sendFile(path.join(__dirname, "build", "index.html")),
);

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
