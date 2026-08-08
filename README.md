# Ellie

Ellie is an experimental bilingual AI voice companion for English and Korean conversations.

Thoriq, Haikal, and Ka-yong (김가영) created the original project in 2024. This repository reconstructs its source from the final Cloudflare Pages deployment after the original Git repository became unavailable.

## Run locally

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`, allow microphone access, choose a language, and start a call.

## Configuration

Ellie uses public Vapi client identifiers:

- `NEXT_PUBLIC_VAPI_PUBLIC_KEY`
- `NEXT_PUBLIC_VAPI_ENGLISH_ASSISTANT_ID`
- `NEXT_PUBLIC_VAPI_KOREAN_ASSISTANT_ID`

Do not add private provider keys to browser variables or Git.

## Safety

Ellie is a research prototype. It is not a medical service and must not replace professional mental-health care.

## License

MIT

