export const ROLES = ["system", "user", "assistant"] as const;

export type MessageRole = (typeof ROLES)[number];

export interface RequestMessage {
  role: MessageRole;
  content: string;
}

export interface LLMConfig {
  model: string;
  temperature?: number;
  top_p?: number;
  stream?: boolean;
  presence_penalty?: number;
  frequency_penalty?: number;
}

export interface ChatOptions {
  type: String
  messages: RequestMessage[];
  config: LLMConfig;
  embeddingModel?: String;
  question?: String;
  questions?: String;
  datatime?: Date;

  onUpdate?: (message: string, chunk: string) => void;
  onFinish?: (message: string) => void;
  onError?: (err: Error) => void;
  onController?: (controller: AbortController) => void;
}

export interface IChoices {
  choices: Array<{
    delta: {
      content: string;
    }
  }>
}

