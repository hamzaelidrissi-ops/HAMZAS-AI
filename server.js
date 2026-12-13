import express from "express";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: "The AI connection is not configured yet. Add your OPENAI_API_KEY to the hosting provider's environment variables."
      });
    }

    const messages = Array.isArray(req.body.messages) ? req.body.messages : [];
    const safeMessages = messages
      .filter(m => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
      .slice(-20)
      .map(m => ({ role: m.role, content: m.content.slice(0, 6000) }));

    const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});
    const response = await client.chat.completions.create({
      model: "gemini-4-hydrogen",
      messages: [
        {
          role: "system",
          content: "You are Hamza's AI, a friendly, intelligent, helpful personal assistant. Be clear, warm, and practical. Support English, Arabic, and French; reply in the language the user uses. Never claim to remember information unless it is present in the conversation. Do not claim to perform actions you cannot perform."
        },
        ...safeMessages
      ]
    });

    res.json({ reply: response.choices?.[0]?.message?.content || "I couldn't form a reply. Please try again." });
  } catch (error) {
    console.error("Chat error:", error?.message || error);
    res.status(500).json({ error: "Hamza's AI had trouble responding. Please try again." });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(port, () => console.log(`Hamza's AI is running on port ${port}`));
