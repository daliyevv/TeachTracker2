
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Gemini Setup
const getApiKey = () => {
  const key = process.env.GEMINI_API_KEY;
  if (!key || key === "undefined" || key === "") {
    console.error("GEMINI_API_KEY is missing. Please set it in the environment variables.");
    return "MISSING_KEY";
  }
  return key;
};

const ai = new GoogleGenAI({ apiKey: getApiKey() });

// API Routes
// Note: Analysis and Bounds detection moved to frontend geminiService.ts

// Vite middleware for development
if (process.env.NODE_ENV !== "production") {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });
  app.use(vite.middlewares);
} else {
  app.use(express.static("dist"));
  app.get("*", (req, res) => {
    res.sendFile("dist/index.html", { root: "." });
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
