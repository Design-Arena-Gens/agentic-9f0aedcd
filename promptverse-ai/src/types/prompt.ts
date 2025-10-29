export type PromptModel =
  | "openai/gpt-4o-mini"
  | "openai/o3-mini"
  | "anthropic/claude-3.5-sonnet"
  | "google/gemini-pro"
  | "meta/llama-3.1-70b"
  | "mistral/mistral-large"
  | "minimax/minimax-01";

export type PromptTone =
  | "Professional"
  | "Conversational"
  | "Analytical"
  | "Inspirational"
  | "Persuasive"
  | "Concise";

export interface Prompt {
  id: string;
  industry: string;
  category: string;
  goal: string;
  role: string;
  title: string;
  content: string;
  tone: PromptTone;
  models: PromptModel[];
  tags: string[];
  difficulty: "Starter" | "Advanced" | "Expert";
}

export interface PromptCollection {
  id: string;
  name: string;
  promptIds: string[];
  createdAt: string;
}
