# SupersedeAI Site

SupersedeAI customer acquisition landing page for booking a 30-minute AI workflow diagnosis.

## Tech Stack

- Vite
- React
- Tailwind CSS
- lucide-react
- Vitest
- Testing Library
- Netlify Functions
- Resend
- environment variables
- Netlify
- serverless
- static hosting

## Local Development

Install dependencies:

```bash
npm install
```

Run the frontend:

```bash
npm run dev
```

Run tests:

```bash
npm test
```

Build:

```bash
npm run build
```

## Netlify Environment Variables

Set these in Netlify before testing the live form:

```bash
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxx
LEAD_TO_EMAIL=founder@example.com
LEAD_FROM_EMAIL=SupersedeAI <leads@example.com>
```

## Netlify Deployment

Use these settings:

- Base directory: `supersedeai-site`
- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`

## GitHub Remote Setup

The parent repository already tracks:

```text
git@github.com:waibihuccc/SupersedeAi.git
```

Useful commands from the repository root:

```bash
git status --short --branch
git push
git pull
```

## Git Identity

Before public collaboration, set a clean Git identity:

```bash
git config user.name "cccchu"
git config user.email "your-github-email@example.com"
```
