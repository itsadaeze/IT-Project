# Smart AI Interview Practice Platform (MVP)

A polished, production-style MVP for students and early professionals to practice interviews with AI-generated role-specific questions, structured feedback, and guided answer improvement.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- OpenAI or Mistral API (server-side only)
- React hooks and local state
- Zod for response validation

## Features

- Role selection with standard role options + custom role
- AI-generated role-specific interview questions
- Text-based answer submission and evaluation
- Structured feedback:
  - Overall score
  - Clarity, Structure, Relevance, Confidence scores
  - Strengths, weaknesses, actionable suggestions
- "Improve My Answer" with:
  - Improved answer
  - Changes made
  - Learning tips
- Session summary with average scoring and growth guidance
- Graceful API fallback mock data for development reliability

## Project Structure

```text
src/
  app/
    api/interview/{question,evaluate,improve,summary}/route.ts
    roles/page.tsx
    session/page.tsx
    summary/page.tsx
    page.tsx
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
  types/
    interview.ts
  utils/
    mockData.ts
    prompts.ts
    roles.ts
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.local.example .env.local
```

3. Configure AI provider in `.env.local`:

```bash
AI_PROVIDER=openai
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4.1-mini
```

For Mistral:

```bash
AI_PROVIDER=mistral
MISTRAL_API_KEY=your_mistral_api_key_here
MISTRAL_MODEL=ministral-8b-latest
```

4. Start development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## API Security Notes

- AI provider keys are only used server-side in route handlers.
- No secret key is exposed to client components.
- If provider key is missing, the app uses safe fallback mock responses for local development.
- Sensitive project mode guards included:
  - Input length limits and trimming
  - Prompt-injection pattern checks
  - In-memory API rate limiting (20 requests/minute per client fingerprint)
  - AI timeout + retry for resilience

## Scripts

- `npm run dev` - start dev server
- `npm run build` - production build
- `npm run start` - run production server
- `npm run lint` - lint project
