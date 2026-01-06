# AI Resume Pro Maker

Starter scaffold for the AI Resume Pro Maker — a clone-style project inspired by resume.io. Includes:

- Next.js + Tailwind CSS scaffold
- API route for AI bullet suggestions (OpenAI integration or local stub)
- Client-side ATS scoring utility and visualizer
- Basic PDF export via `html2canvas` + `jspdf`

Setup

1. Install dependencies:

```powershell
cd "c:/Users/varsh/OneDrive/Desktop/FSWD/resume.io clone"
npm install
```

2. Provide OpenAI key (optional) in `.env.local`:

```
OPENAI_API_KEY=sk-...
```

3. Run dev server:

```powershell
npm run dev
```

Next steps: wire up auth, templates, more robust PDF rendering, and production DB.
