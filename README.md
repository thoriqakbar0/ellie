# Ellie

We lost the Git repository for Ellie. We did still have a copy of the app on Cloudflare Pages. That last deployment is what we’ve had to work from in putting this repository back together.

There were three of us working on Ellie in 2024, Thoriq, Haikal and Ka-yong (김가영). We wanted to try talking to an AI on a voice call. You’ve got a choice of English or Korean. There’s a separate assistant for each, which accounts for two of the three IDs you’ll need below.

## Run locally

```bash
cp .env.example .env.local
npm install
npm run dev
```

I’d fill in `.env.local` before trying the first call. Once the server’s running, go to `http://localhost:3000`, pick a language and start a call. You’ll need to let the browser use your microphone.

## Configuration

These are the three public values to get from Vapi.

- `NEXT_PUBLIC_VAPI_PUBLIC_KEY`
- `NEXT_PUBLIC_VAPI_ENGLISH_ASSISTANT_ID`
- `NEXT_PUBLIC_VAPI_KOREAN_ASSISTANT_ID`

Anything you put here is visible in the browser. Please keep private provider keys out of here and out of Git.

## Safety

Ellie is a research prototype. It is not a medical service and must not replace professional mental-health care.

## License

MIT

