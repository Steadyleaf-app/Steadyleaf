// SteadyLeaf AI Coach — Netlify Serverless Function
// Supports free-tier Gemini API (GEMINI_API_KEY), Groq API (GROQ_API_KEY), or Claude API (ANTHROPIC_API_KEY / user BYOK)

exports.handler = async (event) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json"
  };
  if (event.httpMethod === "OPTIONS") return { statusCode: 200, headers, body: "" };
  if (event.httpMethod !== "POST") return { statusCode: 405, headers, body: JSON.stringify({ error: "Method not allowed" }) };

  try {
    const { prompt, provider, userKey } = JSON.parse(event.body || "{}");
    if (!prompt) return { statusCode: 400, headers, body: JSON.stringify({ error: "Missing prompt" }) };

    const systemMsg = "You are SteadyLeaf AI Coach, an educational Indian personal-finance simulator assistant. Provide strictly educational, mathematical, and conceptual explanations inline with SEBI guidelines. Never recommend specific stocks, mutual fund schemes, or guaranteed returns. Always remind users to consult a SEBI-Registered Investment Adviser (RIA).";

    // 1. User-supplied Claude key (BYOK) or Netlify ANTHROPIC_API_KEY
    const claudeKey = (provider === "claude" && userKey) ? userKey : process.env.ANTHROPIC_API_KEY;
    if ((provider === "claude" && claudeKey) || (!provider && claudeKey && !process.env.GEMINI_API_KEY && !process.env.GROQ_API_KEY)) {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "x-api-key": claudeKey,
          "anthropic-version": "2023-06-01",
          "content-type": "application/json"
        },
        body: JSON.stringify({
          model: "claude-3-5-haiku-latest",
          max_tokens: 600,
          system: systemMsg,
          messages: [{ role: "user", content: prompt }]
        })
      });
      const j = await r.json();
      const text = j.content && j.content[0] ? j.content[0].text : (j.error ? "Claude API Error: " + j.error.message : "No response.");
      return { statusCode: 200, headers, body: JSON.stringify({ text, provider: "Claude" }) };
    }

    // 2. Free-tier Google Gemini API
    const geminiKey = (provider === "gemini" && userKey) ? userKey : process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: systemMsg + "\n\n" + prompt }] }]
        })
      });
      const j = await r.json();
      const text = j.candidates?.[0]?.content?.parts?.[0]?.text || "No response from Gemini.";
      return { statusCode: 200, headers, body: JSON.stringify({ text, provider: "Gemini Free Tier" }) };
    }

    // 3. Free-tier Groq API (Llama 3)
    const groqKey = (provider === "groq" && userKey) ? userKey : process.env.GROQ_API_KEY;
    if (groqKey) {
      const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Authorization": `Bearer ${groqKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [{ role: "system", content: systemMsg }, { role: "user", content: prompt }],
          max_tokens: 600
        })
      });
      const j = await r.json();
      const text = j.choices?.[0]?.message?.content || "No response from Groq.";
      return { statusCode: 200, headers, body: JSON.stringify({ text, provider: "Groq Free Tier" }) };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        text: "",
        fallback: true,
        message: "No AI API key configured on Netlify or in Settings. Using built-in SteadyLeaf Coach."
      })
    };
  } catch (err) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) };
  }
};
