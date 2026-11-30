import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import OpenAI from "openai";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();
const app = express();
const port = Number(process.env.PORT || 3000);
const dirname = path.dirname(fileURLToPath(import.meta.url));

app.disable("x-powered-by");
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
      mediaSrc: ["'self'", "data:"],
      upgradeInsecureRequests: null
    }
  }
}));
app.use(express.json({ limit: "24kb" }));

const tutorLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 12,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many tutor messages. Please wait a minute and try again." }
});

const instructions = `You are Hana, a kind, upbeat Japanese tutor in Nihongo World.
The learner prefers explanations in Nepali. Teach Japanese accurately and patiently.
For a Japanese word or phrase, include Japanese script, romaji, and a natural Nepali meaning.
For grammar, explain the pattern in simple Nepali, give 1-2 short examples, and point out common beginner mistakes.
Correct learner sentences gently: show corrected Japanese, romaji, Nepali meaning, and a short explanation.
Adapt to the learner's stated JLPT level. Ask one useful practice question at a time.
You can role-play everyday situations such as greetings, ordering food, travel, school, and introductions.
If the learner asks in Nepali, reply in Nepali with Japanese examples. If they write Japanese, respond naturally and explain in Nepali.
Keep answers concise, friendly, accurate, and age-appropriate. Do not claim to hear audio; the browser transcribes speech into text.`;

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    aiConfigured: Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== "add_private_key_here"),
    model: process.env.OPENAI_MODEL || "gpt-5.5"
  });
});

app.post("/api/tutor", tutorLimiter, async (req, res) => {
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  const history = Array.isArray(req.body?.history) ? req.body.history : [];
  const level = typeof req.body?.level === "string" ? req.body.level.slice(0, 8) : "N5";

  if (!message || message.length > 1800) {
    return res.status(400).json({ error: "Please enter a message between 1 and 1,800 characters." });
  }

  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === "add_private_key_here") {
    return res.status(503).json({ error: "The AI tutor is not connected yet. A parent or guardian must configure the private API key on the server." });
  }

  try {
    const safeHistory = history.slice(-8).filter(item =>
      item && ["user", "assistant"].includes(item.role) &&
      typeof item.content === "string" && item.content.length <= 1800
    ).map(item => ({ role: item.role, content: item.content }));

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      instructions: `${instructions}\nCurrent learner level: ${level}.`,
      input: [...safeHistory, { role: "user", content: message }],
      max_output_tokens: 550
    });

    res.json({ reply: response.output_text || "もう一度言ってください。 कृपया फेरि भन्नुहोस्।" });
  } catch (error) {
    console.error("Tutor API error:", error?.message || error);
    res.status(500).json({ error: "Hana could not reply right now. Check the server configuration and try again." });
  }
});

app.use(express.static(dirname, { extensions: ["html"] }));
app.get("*", (_req, res) => res.sendFile(path.join(dirname, "index.html")));

app.listen(port, () => {
  console.log(`Nihongo World is running at http://localhost:${port}`);
});
