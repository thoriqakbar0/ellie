export type EllieConfig = Readonly<{
  publicKey: string;
  englishAssistantId: string;
  koreanAssistantId: string;
}>;

/** Returns Ellie public client configuration, or null when configuration is incomplete. */
export function getEllieConfig(): EllieConfig | null {
  const publicKey = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY;
  const englishAssistantId = process.env.NEXT_PUBLIC_VAPI_ENGLISH_ASSISTANT_ID;
  const koreanAssistantId = process.env.NEXT_PUBLIC_VAPI_KOREAN_ASSISTANT_ID;

  if (!publicKey || !englishAssistantId || !koreanAssistantId) {
    return null;
  }

  return { publicKey, englishAssistantId, koreanAssistantId };
}

