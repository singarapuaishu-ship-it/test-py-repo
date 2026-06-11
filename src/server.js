require("dotenv").config();

const express = require("express");
const path = require("path");
const axios = require("axios");

const app = express();

const PORT = process.env.PORT || 3000;
const BOT_NAME = process.env.BOT_NAME || "Nova";

app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    bot: BOT_NAME,
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    const userMessage =
      messages && messages.length
        ? messages[messages.length - 1].content
        : "";

    const ollamaResponse = await axios.post(
      "http://127.0.0.1:11434/api/generate",
      {
        model: "llama3:latest",
        prompt: userMessage,
        stream: false,
      },
      {
        timeout: 120000,
      }
    );

    const reply =
      ollamaResponse.data.response ||
      "Sorry, I could not generate a response.";

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    res.write(`data: ${JSON.stringify({ text: reply })}\n\n`);
    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (error) {
    console.error("========== OLLAMA ERROR ==========");
    console.error(error.response?.data || error.message);
    console.error("==================================");

    res.setHeader("Content-Type", "text/event-stream");

    res.write(
      `data: ${JSON.stringify({
        text: `Ollama Error: ${
          error.response?.data?.error || error.message
        }`,
      })}\n\n`
    );

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  }
});

app.listen(PORT, () => {
  console.log(`${BOT_NAME} running at http://localhost:${PORT}`);
});