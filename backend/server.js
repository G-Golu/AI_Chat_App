import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();



const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    // 🧠 STEP 1: Ask AI to classify intent (LANGUAGE INDEPENDENT)
    const classification = await client.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [
    {
      role: "system",
      content:
        "You are an intent classifier. If the message refers in ANY way to who you are, who made you, who developed you, your origin, your creator, or your identity, reply ONLY with YES. Otherwise reply ONLY with NO."
    },
    {
      role: "user",
      content: message
    }
  ],
});


    const isIdentityQuestion =
      classification.choices[0].message.content.trim() === "YES";

    // 🔒 STEP 2: HARD OVERRIDE (JUST LIKE CHATGPT)
    if (isIdentityQuestion) {
      return res.json({
        reply:
          "I’m a custom AI assistant developed by Golu Kumar as part of an AI Chat Application project. I’m designed to help users with learning, questions, and general assistance."
      });
    }

    // 🟢 STEP 3: NORMAL AI RESPONSE
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a custom AI assistant developed by Golu Kumar. Never mention OpenAI or ChatGPT."
        },
        {
          role: "user",
          content: message
        }
      ],
    });

    let reply = response.choices[0].message.content;

    // 🔥 FINAL SAFETY NET (BRANDING PROTECTION)
    reply = reply.replace(/openai/gi, "Golu Kumar");
    reply = reply.replace(/chatgpt/gi, "this AI assistant");

    res.json({ reply });
  } catch (err) {
    console.error("AI Error:", err);
    res.status(500).json({ error: "AI error" });
  }
});

app.listen(5000, () => {
  console.log("✅ Backend running on http://localhost:5000");
});
