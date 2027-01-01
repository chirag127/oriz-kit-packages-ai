export interface AIProvider {
  name: string;
  url: string;
  preflightCors: boolean;
  responseCors: boolean;
  status: number;
  health: "up" | "down";
}

export const AI_PROVIDERS: AIProvider[] = [
  { name: "pollinations", url: "https://pollinations.ai", preflightCors: true, responseCors: true, status: 200, health: "up" },
  { name: "g4f", url: "https://g4f.in", preflightCors: true, responseCors: true, status: 401, health: "up" },
  { name: "g4f-nvidia", url: "https://g4f.nvidia.com", preflightCors: true, responseCors: true, status: 401, health: "up" },
  { name: "g4f-groq", url: "https://g4f.groq.com", preflightCors: true, responseCors: true, status: 401, health: "up" },
  { name: "g4f-community", url: "https://g4f.community", preflightCors: true, responseCors: true, status: 401, health: "up" },
  { name: "grexlabs", url: "https://grexlabs.com", preflightCors: true, responseCors: false, status: 403, health: "up" },
  { name: "ai-horde", url: "https://aihorde.net", preflightCors: true, responseCors: true, status: 200, health: "up" },
  { name: "llm7", url: "https://llm7.io", preflightCors: true, responseCors: true, status: 200, health: "up" },
  { name: "puter", url: "https://puter.com", preflightCors: true, responseCors: false, status: 200, health: "up" },
  { name: "gemini", url: "https://gemini.google.com", preflightCors: true, responseCors: true, status: 400, health: "up" },
  { name: "openrouter", url: "https://openrouter.ai", preflightCors: true, responseCors: true, status: 401, health: "up" },
  { name: "groq", url: "https://groq.com", preflightCors: true, responseCors: true, status: 401, health: "up" },
  { name: "cohere", url: "https://cohere.com", preflightCors: true, responseCors: true, status: 401, health: "up" },
  { name: "anthropic", url: "https://anthropic.com", preflightCors: true, responseCors: true, status: 401, health: "up" },
];