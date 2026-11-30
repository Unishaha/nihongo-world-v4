import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import path from "node:path";
import { gunzipSync } from "node:zlib";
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
    aiConfigured: Boolean(process.env.GEMINI_API_KEY),
    provider: "Gemini",
    model: process.env.GEMINI_MODEL || "gemini-2.5-flash"
  });
});


// Public dictionary data is downloaded and cached by the server. No user upload or API key is needed.
let dictionaryCache = null;
let dictionaryLoadPromise = null;
function decodeXML(value = "") {
  return value.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(\d+);/g, (_m, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_m, n) => String.fromCodePoint(parseInt(n, 16)));
}
function tagValues(block, tag) {
  return [...block.matchAll(new RegExp(`<${tag}\b[^>]*>([\s\S]*?)<\/${tag}>`, "g"))].map(m => decodeXML(m[1].replace(/<[^>]+>/g, "").trim())).filter(Boolean);
}
async function loadDictionary() {
  if (dictionaryCache) return dictionaryCache;
  if (dictionaryLoadPromise) return dictionaryLoadPromise;
  dictionaryLoadPromise = (async () => {
    const urls = ["https://www.edrdg.org/pub/Nihongo/JMdict_e.gz", "https://ftp.edrdg.org/pub/Nihongo/JMdict_e.gz"];
    let xml = "", lastError;
    for (const url of urls) {
      try {
        const response = await fetch(url, { headers: { "User-Agent": "NihongoWorld/5.1 dictionary client" }, signal: AbortSignal.timeout(45000) });
        if (!response.ok) throw new Error(`Dictionary source returned ${response.status}`);
        let bytes = Buffer.from(await response.arrayBuffer());
        if (bytes[0] === 0x1f && bytes[1] === 0x8b) bytes = gunzipSync(bytes);
        xml = bytes.toString("utf8");
        if (!xml.includes("<entry")) throw new Error("Dictionary source format was not recognized");
        break;
      } catch (error) { lastError = error; }
    }
    if (!xml) throw lastError || new Error("Dictionary source unavailable");
    const entries = [];
    const entryPattern = /<entry\b[^>]*>([\s\S]*?)<\/entry>/g;
    let match;
    while ((match = entryPattern.exec(xml)) && entries.length < 12000) {
      const block = match[1];
      const written = tagValues(block, "keb")[0];
      const reading = tagValues(block, "reb")[0];
      const glosses = tagValues(block, "gloss");
      const jp = written || reading;
      if (!jp || !glosses.length) continue;
      entries.push({ jp, reading: reading || "", romaji: "", english: glosses.slice(0, 4).join("; "), meaning: "", level: "Unclassified", topic: "Unclassified", source: "JMdict / EDRDG" });
    }
    if (entries.length < 10000) throw new Error(`Only ${entries.length} entries could be loaded; at least 10,000 are required.`);
    dictionaryCache = entries;
    console.log(`Loaded ${entries.length} JMdict entries into memory.`);
    return dictionaryCache;
  })().finally(() => { dictionaryLoadPromise = null; });
  return dictionaryLoadPromise;
}
app.get("/api/dictionary", async (_req, res) => {
  try {
    const entries = await loadDictionary();
    res.set("Cache-Control", "public, max-age=3600");
    res.json({ ok: true, count: entries.length, source: "JMdict / EDRDG", words: entries });
  } catch (error) {
    console.error("Dictionary load error:", error?.message || error);
    res.status(503).json({ ok: false, error: "The online Japanese dictionary could not be reached right now. The built-in starter vocabulary is still available." });
  }
});

app.post("/api/tutor", tutorLimiter, async (req, res) => {
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  const history = Array.isArray(req.body?.history) ? req.body.history : [];
  const level = typeof req.body?.level === "string" ? req.body.level.slice(0, 8) : "N5";

  if (!message || message.length > 1800) {
    return res.status(400).json({ error: "Please enter a message between 1 and 1,800 characters." });
  }

  if (!process.env.GEMINI_API_KEY) {
    const basics = {
      "こんにちは": "こんにちは！ (konnichiwa) को अर्थ नमस्कार / शुभ दिउँसो हो। यसलाई दिउँसोको सामान्य अभिवादनका रूपमा प्रयोग गरिन्छ। अब तपाईंको पालो: おはようございます को अर्थ के हो?",
      "ありがとう": "ありがとう (arigatou) को अर्थ धन्यवाद हो। अझ विनम्र रूपमा ありがとうございます (arigatou gozaimasu) भन्न सकिन्छ।",
      "おはよう": "おはよう (ohayou) को अर्थ शुभ प्रभात हो। विनम्र रूपमा おはようございます (ohayou gozaimasu) प्रयोग गर्नुहोस्।",
      "こんばんは": "こんばんは (konbanwa) को अर्थ शुभ साँझ हो। साँझ भेट्दा प्रयोग गरिन्छ।",
      "すみません": "すみません (sumimasen) को अर्थ माफ गर्नुहोस् / excuse me हो। कसैको ध्यान खिच्न वा क्षमा माग्न प्रयोग गर्न सकिन्छ।",
      "水": "水 (みず / mizu) को अर्थ पानी हो। उदाहरण: 水をください (mizu o kudasai) = कृपया पानी दिनुहोस्।",
      "猫": "猫 (ねこ / neko) को अर्थ बिरालो हो। उदाहरण: 猫がいます (neko ga imasu) = बिरालो छ।",
      "犬": "犬 (いぬ / inu) को अर्थ कुकुर हो। उदाहरण: 犬がいます (inu ga imasu) = कुकुर छ।"
    };
    const found = Object.entries(basics).find(([key]) => message.includes(key));
    const reply = found ? found[1] : "こんにちは！ म Hana को offline practice mode हुँ। अहिले म सामान्य अभिवादन र केही आधारभूत शब्दमा मद्दत गर्न सक्छु। उदाहरणका लागि こんにちは, ありがとう, 水, 猫 वा 犬 लेखेर अभ्यास गर्नुहोस्। पूर्ण AI संवादका लागि server मा निजी API key अभिभावक/अभिभाविकाले सुरक्षित रूपमा सेटअप गर्नुपर्छ।";
    return res.json({ reply, mode: "offline" });
  }

  try {
    const safeHistory = history.slice(-8).filter(item =>
      item && ["user", "assistant"].includes(item.role) &&
      typeof item.content === "string" && item.content.length <= 1800
    ).map(item => ({ role: item.role, content: item.content }));

    // Keep the Gemini key on the server; never expose it to browser JavaScript.
    const contents = [...safeHistory, { role: "user", content: message }].map(item => ({
      role: item.role === "assistant" ? "model" : "user",
      parts: [{ text: item.content }]
    }));
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: `${instructions}\nCurrent learner level: ${level}.` }] },
        contents,
        generationConfig: { maxOutputTokens: 550, temperature: 0.7 }
      }),
      signal: AbortSignal.timeout(45000)
    });
    const data = await response.json();
    if (!response.ok) {
      console.error("Gemini API error:", data?.error?.message || response.statusText);
      throw new Error(`Gemini request failed (${response.status})`);
    }
    const reply = data?.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("").trim();
    res.json({ reply: reply || "もう一度言ってください。 कृपया फेरि भन्नुहोस्。" });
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
