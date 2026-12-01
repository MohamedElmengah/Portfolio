# nous.ai — Mohamed Elmengah Portfolio

Personal portfolio for **Mohamed Elmengah** — AI / Machine Learning Engineer, AWS ML Trainee (DEPI), Microsoft Certified Fabric Analytics Engineer Associate, and creator of **Dawem** & **Quiz Solver**.

## Highlights

- **Bilingual (EN / AR)** with instant `LTR` / `RTL` layout switching
- **Dark & Light Themes** with interactive Neural Constellation `<canvas>` background
- **Interactive AI Lab** showcasing the 5-stage RAG & Multi-Agent consensus pipelines
- **Projects Showcase** featuring [Dawem](https://dawem-app.vercel.app) and [Quiz Solver Extension](https://github.com/MohamedElmengah/quiz-solver-extension)
- **Filterable Certifications & Timeline** covering ITI, DEPI (AWS ML), IctHub, and Outlier
- **Floating AI Guide** for quick recruiter Q&A

## Stack

- **Frontend:** Semantic HTML5, Modern CSS3, Vanilla JavaScript, HTML5 Canvas
- **AI Assistant Backend:** Zero-dependency Vercel Serverless Function ([`api/chat.js`](./api/chat.js)) with **Gemini** → **Groq** automatic failover and smart local fallback
- **Hosting:** Zero-build static + serverless deployment on Vercel

## Enabling the Real AI Assistant (Vercel)

1. Import this repository into **Vercel** and deploy.
2. In **Project Settings → Environment Variables**, add either or both:
   - `GEMINI_API_KEY` (Google AI Studio key)
   - `GROQ_API_KEY` (Groq Cloud key, used as automatic fallback)
3. Redeploy — the **AI GUIDE** widget will automatically use `/api/chat` for real-time LLM answers.

## Connect

- **LinkedIn:** [linkedin.com/in/mohamedelmengah](https://www.linkedin.com/in/mohamedelmengah)
- **GitHub:** [github.com/MohamedElmengah](https://github.com/MohamedElmengah)
- **Email:** mohammedelmengah@gmail.com
