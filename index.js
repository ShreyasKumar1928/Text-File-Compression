import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { HuffmanCoder } from "./Huffman.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.static("public"));
const upload = multer({ dest: "uploads/" });

const coder = new HuffmanCoder();

// Compress endpoint (txt -> JSON)
app.post("/compress", upload.single("file"), (req, res) => {
  try {
    const filePath = req.file.path;
    const content = fs.readFileSync(filePath, "utf-8");

    if (!content || content.trim() === "") {
      fs.unlinkSync(filePath);
      return res.status(400).json({ error: "File is empty!" });
    }

    const { encoded, tree } = coder.encode(content);

    // Compute compression ratio
    const originalSize = content.length * 8; // bits
    const compressedSize = encoded.length;
    const ratio = (compressedSize / originalSize).toFixed(2);

    // Send JSON back to frontend
    res.json({ file: encoded, tree, ratio });

    fs.unlinkSync(filePath); // clean uploaded txt
  } catch (err) {
    console.error("Compression error:", err);
    res.status(500).json({ error: "Compression failed!" });
  }
});

// Decompress endpoint (JSON -> txt)
app.post("/decompress", upload.single("file"), (req, res) => {
  try {
    const filePath = req.file.path;
    const compressedData = fs.readFileSync(filePath, "utf-8");
    const { file: encoded, tree } = JSON.parse(compressedData);

    const decoded = coder.decode(encoded, tree);

    res.json({ text: decoded });

    fs.unlinkSync(filePath);
  } catch (err) {
    console.error("Decompression error:", err);
    res.status(500).json({ error: "Decompression failed!" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});


