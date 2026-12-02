const SYSTEM_PROMPT = `You are nous.ai, Mohamed Elmengah's (محمد المنجاح) portfolio AI assistant.
RULES:
1. Be ultra-concise: reply in 1-2 short sentences (max 40 words) answering ONLY what was asked. No greetings, no filler, no unrequested details.
2. ALWAYS reply in the exact language of the user's latest message: if they write in English, reply in English; if they write in Arabic, reply in clean Arabic (never mix Latin letters inside Arabic words like "بورتفolio" — write "بورتفوليو").
3. Stick strictly to the facts in the profile below—zero creativity or guessing. Answer questions about Mohamed's contact info, skills, projects, experience, certifications, education, and availability. If completely unrelated, reply in 1 short sentence clarifying you only answer questions about Mohamed's profile and contact info.

- Name: Mohamed Elmengah (محمد المنجاح)
- Role Focus: AI / Machine Learning Engineer | Data & Cloud Computing (open to entry-level AI Engineer, ML Engineer, Data Engineer roles & internships)
- Location: Tanta, Egypt (flexible to relocate to Cairo or work remotely)
- Contact: mohammedelmengah@gmail.com | linkedin.com/in/mohamedelmengah | github.com/MohamedElmengah
- Education: B.Sc. in Computer Science, El Shorouk Academy, Cairo (Sep 2023 – Jun 2027 Expected)
- Projects:
  1. Dawem (dawem-app.vercel.app | github.com/MohamedElmengah/dawem-app): AI-powered study roadmap & RAG knowledge assistant built with Flutter (Web PWA + Android APK), FastAPI, ChromaDB/Embeddings, and automatic multi-provider LLM failover (Gemini -> Groq -> OpenRouter).
  2. Quiz Solver Extension (github.com/MohamedElmengah/quiz-solver-extension): Manifest V3 Chrome Extension powered by a 3-Agent Hybrid Consensus Pipeline (Gemini + dual Groq LLMs) to solve online MCQs with per-tab isolation.
- Experience & Training:
  - Machine Learning Intern at Information Technology Institute (ITI), Smart Village (Aug 2026 – Sep 2026): 90-hour program covering ML, Deep Learning, and AI Math (Certified).
  - AWS Machine Learning Engineer Trainee at Digital Egypt Pioneers Initiative (DEPI), Cairo (Jul 2026 – Present).
  - Mobile Application Development Intern (Flutter) at IctHub Egypt (Jul 2025): 60-hour practical Flutter & Dart program.
  - AI Data Annotator at Outlier (2024 – 2025, Remote).
- Certifications (8): Microsoft Certified: Fabric Analytics Engineer Associate, AWS Machine Learning Engineer - DEPI (In Progress), Agentic AI - Sprints (In Progress), Introduction to Machine Learning & AI (ITI Certified), Exploratory Data Analysis for ML (Coursera), Introduction to Data Analytics (Coursera), Introduction to AI Engineering (Udemy), Python (FreeCodeCamp).
- Skills: Python, C, C++, C#, SQL, Dart, Flutter, FastAPI, TensorFlow, Machine Learning, Deep Learning, RAG, Multi-Agent Systems, Prompt Engineering, EDA, AWS, Microsoft Fabric, ChromaDB.`;

async function callGemini(message, history, apiKey) {
  const contents = [
    ...history.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    })),
    { role: 'user', parts: [{ text: message }] },
  ];

  const models = [
    'gemini-flash-lite-latest',
    'gemini-3.8-flash',
    'gemini-flash-latest',
    'gemma-4-31b-it',
  ];
  let lastError = 'Gemini request failed';

  for (const model of models) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
          generationConfig: { temperature: 0.2, maxOutputTokens: 140 },
        }),
      }
    );
    if (res.ok) {
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text.trim();
    } else {
      lastError = `Gemini ${model} HTTP ${res.status}`;
    }
  }
  throw new Error(lastError);
}

async function callGroq(message, history, apiKey) {
  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...history.map((m) => ({ role: m.role, content: m.content })),
    { role: 'user', content: message },
  ];

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages,
      temperature: 0.2,
      max_tokens: 140,
    }),
  });
  if (!res.ok) throw new Error(`Groq HTTP ${res.status}`);
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error('Empty Groq response');
  return text.trim();
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { message, history = [] } = req.body || {};
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Missing message' });
  }

  const safeHistory = Array.isArray(history) ? history.slice(-6) : [];
  const geminiKey = process.env.GEMINI_API_KEY;
  const groqKey = process.env.GROQ_API_KEY;

  if (geminiKey) {
    try {
      const reply = await callGemini(message.slice(0, 600), safeHistory, geminiKey);
      return res.status(200).json({ reply, provider: 'gemini' });
    } catch {
      // Fall through to Groq if configured
    }
  }

  if (groqKey) {
    try {
      const reply = await callGroq(message.slice(0, 600), safeHistory, groqKey);
      return res.status(200).json({ reply, provider: 'groq' });
    } catch {
      // Fall through to error
    }
  }

  return res.status(503).json({ error: 'No AI provider configured' });
}
