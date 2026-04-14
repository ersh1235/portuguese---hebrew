import "dotenv/config";
import express from "express";
import cors from "cors";
import speakRouter from "./src/routes/speak.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ── Routes ───────────────────────────────────────────────────────────────────
app.use("/api", speakRouter);

app.get("/health", (_req, res) => res.json({ status: "ok" }));

// ── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Portuguese TTS server running on http://localhost:${PORT}`);
  console.log(`POST http://localhost:${PORT}/api/speak`);
});
