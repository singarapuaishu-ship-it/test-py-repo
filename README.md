# 🤖 AI Chatbot — Powered by Anthropic Claude

A sleek, production-ready AI chatbot with streaming responses, multi-turn conversation memory, and a beautiful dark UI.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up your API key
```bash
cp .env.example .env
```
Then edit `.env` and replace `your_api_key_here` with your real Anthropic API key.

👉 Get your API key at: https://console.anthropic.com

### 3. Run the chatbot
```bash
npm start
```

Open your browser to **http://localhost:3000** — you're live! 🎉

---

## 🛠 Development Mode (auto-restart)
```bash
npm run dev
```

---

## ⚙️ Configuration (`.env`)

| Variable         | Default                          | Description                          |
|-----------------|----------------------------------|--------------------------------------|
| `ANTHROPIC_API_KEY` | *(required)*                | Your Anthropic API key               |
| `PORT`          | `3000`                           | Server port                          |
| `BOT_NAME`      | `Nova`                           | Display name for your bot            |
| `SYSTEM_PROMPT` | *(friendly assistant prompt)*    | Instructions/persona for the AI      |

---

## 🗂 Project Structure

```
ai-chatbot/
├── public/
│   └── index.html        # Frontend UI (HTML/CSS/JS)
├── src/
│   └── server.js         # Express server + Anthropic API
├── .env.example          # Environment variable template
├── .gitignore
├── package.json
└── README.md
```

---

## ✨ Features

- 🌊 **Streaming responses** — text appears in real-time as Claude generates it
- 💬 **Multi-turn memory** — full conversation context maintained per session
- 🎨 **Beautiful dark UI** — polished chat interface with animations
- 💡 **Suggestion chips** — quick-start prompts on the welcome screen
- 🔧 **Easy customization** — change bot name, persona, and system prompt via `.env`
- 🔄 **Clear chat** — reset conversation with one click

---

## 🔒 Security Notes

- Never commit your `.env` file (it's in `.gitignore`)
- The API key is server-side only — never exposed to the browser
- For production, add rate limiting and authentication

---

## 📦 Tech Stack

- **Backend**: Node.js + Express
- **AI**: Anthropic Claude (claude-sonnet-4-20250514)
- **Frontend**: Vanilla HTML/CSS/JS (no build step needed)
- **Streaming**: Server-Sent Events (SSE)
