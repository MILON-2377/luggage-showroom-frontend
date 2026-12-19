import type { Language } from "./faq.types";

export type ChatFeedback = "helpful" | "not_helpful";

export type ChatMessageRole = "user" | "assistant";

export interface ChatRequest {
  message: string;
  conversation_id?: string | null;
  language?: Language | null;
}

export interface ChatResponse {
  conversation_id: string;
  message_id: string;
  answer: string;
}

export interface ChatFeedbackRequest {
  feedback: ChatFeedback;
}

export interface ChatUiMessage {
  id: string;
  backendMessageId?: string;
  role: ChatMessageRole;
  content: string;
  isStreaming?: boolean;
  feedback?: ChatFeedback | null;
  error?: string | null;
}

export interface StreamChatCallbacks {
  onChunk: (chunk: string) => void;
  onComplete: (meta: { conversationId: string; messageId: string }) => void;
  onError: (error: Error) => void;
}