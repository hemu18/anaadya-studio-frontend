# Anaadya Studio – Frontend

The web app for [Anaadya Studio](https://github.com/hemu18/anaadya-studio-backend), an AI tool that turns one photo of a piece of jewellery into catalogue and on-model images, with a person approving every step.

**Status: paused.** See the backend README for the full write-up: what worked, what broke and what's next.

## Screens

One screen per stage of the approval flow, so no step can be skipped:

| Screen | What happens |
| --- | --- |
| Home | Start a new session |
| Upload | Add the jewellery photo, type and size |
| Image type | Choose catalogue or model image |
| Rotation | For model images, see the suggested model profile |
| Prompt review | Read and approve the prompt; blocked instructions are flagged |
| Generating | Live progress while the background job runs |
| Review | Compare variations against a checklist and approve one |
| Download | Download the approved image |
| Log | Every generation and its status |

## Run it locally

```bash
cp .env.example .env      # set VITE_API_URL to the backend, e.g. http://localhost:8000
npm install
npm run dev
```

Stack: React, Vite, Tailwind. Deployed on Vercel while live.
