const express = require("express");
const multer = require("multer");
const axios = require("axios");
const cors = require("cors");
const FormData = require("form-data");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (username === "admin" && password === "admin") {
    res.json({ token: "admin-token", role: "admin" });
  } else if (username && password) {
    res.json({ token: "user-token", role: "user" });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

app.post("/register", (req, res) => {
  res.json({ success: true });
});

app.post("/predict", upload.single("audio"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    const form = new FormData();
    form.append("file", fs.createReadStream(req.file.path), { filename: req.file.originalname });

    const response = await axios.post(
      "http://127.0.0.1:5000/predict-audio",
      form,
      { headers: { ...form.getHeaders() } }
    );
    res.json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "ML API failed" });
  } finally {
    if (req.file) { try { fs.unlinkSync(req.file.path); } catch (e) {} }
  }
});

app.post("/detect-face", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    const form = new FormData();
    form.append("file", fs.createReadStream(req.file.path), { filename: req.file.originalname });

    const response = await axios.post(
      "http://127.0.0.1:5000/predict-image",
      form,
      { headers: { ...form.getHeaders() } }
    );
    res.json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "ML Face API failed" });
  } finally {
    if (req.file) { try { fs.unlinkSync(req.file.path); } catch (e) {} }
  }
});

app.listen(5001, () => console.log("Backend running on port 5001"));