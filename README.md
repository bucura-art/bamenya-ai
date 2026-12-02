
# 📘 BAMENYA AI

**Version:** MVP v1
**Tech Stack:** Next.js + TypeScript + Google Gemini API + Supabase
**Goal:** Build a concise, AI assistant optimized for summaries and multiple-choice precision.

# 2. 🎯 About it

BAMENYA AI is a progressive web-app that wraps genarative AI models to answer simple queries — Bucura started its development for study purposes
---

# 3. Core Features (MVP)

## 3.1 Chat Interface

* Real-time AI chat
* Message history
* Conversation persistence
* Streaming responses through Gemini

---

## 3.2 Modes System

Users can switch between:

### ✏️ Exam Mode
### 📚 Explanation Mode
### 📄 Summary Mode

---

## 3.3 Documents/images

* Upload PDF file or image
* Extract text
* Summarize
* Generate revision questions

---

# 4. 🖥️ User Interaction Flow

## 4.1 Authentication

* Email + password (Supabase Auth)
* Notes: No OTP is sent to verify user email

---

## 4.2 Chat Flow

1. User selects mode
2. User sends message
3. Backend:
    * Wraps message in structured system prompt
    * Sends to Gemini API
    * Applies formatting control
4. Response stored in database
5. Response returned to frontend

---

# 5. 🧩 System Architecture

```
Frontend (Next.js)
      ↓
API Route (/api/chat)
      ↓
AI Service Layer (lib/ai.ts)
      ↓
Google Gemini API
      ↓
Response Processing Layer
      ↓
Database (Supabase)
```

---

# 6. 🗄 Database Structure 
Detailed in app/database/schema.sql)

---

# 7. 🤖 Google Gemini API Integration

## 7.1 Actually LLM Model

* Currently uses `gemini-2.5-flash`

---

## 7.2 AI Service Layer (lib/ai.ts)

Responsibilities:

* Choose model
* Inject system prompt
* Enforce max tokens
* Enforce concise output
* Return structured response

---

# 8. 🎛 Prompt Engineering Strategy

## 8.1 Base System Prompt

```
You are BAMENYA AI, a student AI assistant.

Rules:
- Stay strictly on topic.
- Avoid unnecessary explanations.
- Be concise and structured.
- Use bullet points when explaining.
```

---

## 8.2 Study Mode Prompt Add-on

```
If the question is multiple choice:
- Return only the correct option letter.
- Provide one short sentence justification.
- Do not explain further.
```

---

## 8.3 Summary Mode Prompt Add-on

```
Summarize the text clearly.
Use bullet points.
Keep it short and academic.
```

---

# 9. 🔒 Cost & Token Control Strategy

* max_tokens limit (400–600)
* temperature ≤ 0.5
* limit user messages per day
* store token usage
* enforce free-tier caps

---

# 10. 🎨 Frontend Pages

## / (Landing Page)

* Hero
* What makes it different
* Call to action

## /dashboard

* Conversations list
* New chat button
* Mode selector

## /chat/[id]

* Chat UI
* Message history
* Streaming output

---

# 12. Development Phases & Credits

## Phase 1

* Auth
* Chat UI
* Gemini integration
* Mode-based prompts

## Phase 2

* Conversation persistence
* Token tracking
* Usage limits

## Phase 3

* image reader
* PDF summarizer
* Revision generator
* UI refinement

## Phase 4 Monetization & Improvement (Future Phase)

Free Tier:

* 20 messages per day
* No PDF upload

Pro Tier:

* Unlimited chat
* PDF summarization
* Priority model
* Revision question generator
---
