# Smart AI Interview Practice Platform

A production-style MVP for students and early professionals to practice interviews with role-specific questions, structured feedback, answer improvement, and session summaries.

This project is built to run in multiple modes:
- **Mock mode** (no API key required) for zero-friction demos and grading
- **OpenAI mode** for live AI scoring and coaching
- **Mistral mode** for live AI scoring and coaching



---

## 1) Key Capabilities

- Role-based interview practice (predefined roles + custom role)
- One-question-at-a-time interview flow
- Structured answer evaluation:
  - overall score
  - clarity, structure, relevance, confidence
  - strengths, weaknesses, suggestions, summary
- "Improve My Answer" rewrite with:
  - improved answer
  - changes made
  - learning tips
- End-of-session summary with averages and growth guidance
- Session persistence across refresh (local storage)
- Fallback evaluator/improver when live AI is unavailable

---

## 2) Tech Stack

- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React hooks**
- **Zod** (input/output validation)
- **OpenAI SDK** + **Mistral HTTP API** (server-side integration)

---

## 3) Architecture Overview

The app separates UI, session state, and AI integration:

- **UI components** in `src/components`
- **Page routes** in `src/app`
- **Server APIs** in `src/app/api/interview/*`
- **AI service + provider routing** in `src/lib`
- **Prompt templates** in `src/utils/prompts.ts`
- **Mock fallback intelligence** in `src/utils/mockData.ts`
- **Types/contracts** in `src/types/interview.ts`

### High-level flow
1. Select role
2. Generate question
3. Submit answer
4. Evaluate answer
5. Optional improve/retry
6. Next question or end session
7. Generate summary

---

## 4) Project Structure

```text
src/
  app/
    api/interview/
      question/route.ts
      evaluate/route.ts
      improve/route.ts
      summary/route.ts
    page.tsx
    roles/page.tsx
    session/page.tsx
    summary/page.tsx
  components/
    interview/
    landing/
    layout/
    ui/
  hooks/
    useInterviewSession.ts
  lib/
    aiService.ts
    apiClient.ts
    openai.ts
    rateLimit.ts
    security.ts
  types/
    interview.ts
  utils/
    mockData.ts
    prompts.ts
    roles.ts
    textClean.ts
```

---

## 5) Quick Start

### Prerequisites
- Node.js 18+ (recommended 20+)
- npm

### Install
```bash
npm install
```

### Create env file
Windows PowerShell:
```powershell
Copy-Item .env.local.example .env.local
```

macOS/Linux:
```bash
cp .env.local.example .env.local
```

### Run
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---


## 6) Mock Mode (No Paid API Required)

If no valid provider key is configured:
- Question generation uses role-aware mock questions
- Evaluation uses answer-aware mock scoring logic
- Improvement uses mock rewrite coaching
- Summary still works normally




## 7) API Endpoints

All endpoints are server-side (`POST`):

- `/api/interview/question`
  - input: role, index, askedQuestions
  - output: question, type

- `/api/interview/evaluate`
  - input: role, question, answer
  - output: structured evaluation scores + insights

- `/api/interview/improve`
  - input: question, answer
  - output: improved answer + changes + learning tips

- `/api/interview/summary`
  - input: role, entries
  - output: averages + key strengths + improvement areas + note

---

## 8) Validation, Safety, and Reliability

Built-in safeguards:

- Request validation with Zod schemas
- Input length constraints and trimming
- Prompt-injection pattern checks
- In-memory rate limiting (20 requests/min per client fingerprint)
- Timeout + retry in AI calls
- Fallback response path if provider output is malformed
- Display text cleanup for markdown noise in model outputs



---

## 9) UI/UX Notes

- Modern, calm visual style
- Responsive layouts (desktop/mobile)
- Structured feedback cards with clear hierarchy
- Loading states and readable error states
- Session persistence across refresh in interview flow

---

## 10) Scripts

- `npm run dev` - start development server
- `npm run build` - create production build
- `npm run start` - run production server
- `npm run lint` - run ESLint

---

## 11) Deployment Plan

This project is planned for deployment on **Vercel** for live access and portfolio demonstration.

Launch Link: [https://your-project-name.vercel.app](https://your-project-name.vercel.app)




## 14) License / Usage

For educational and portfolio demonstration, created by **Author:** Ugwu Adaeze, M01110168
