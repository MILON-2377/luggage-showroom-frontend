import type { Language } from "./faq.types";

export type ChatFeedback = "helpful" | "not_helpful";

export type ChatMessageRole = "user" | "assistant";

export interface ChatRequest {
  message: string;
  conversation_id?: string | null;
  language?: Language | null;
}

export interface ChatFeedbackRequest {
  feedback: ChatFeedback;
}

export interface ChatStreamDoneMeta {
  conversationId: string;
  messageId: string;
}

export interface ChatStreamErrorPayload {
  code?: string;
  message: string;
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
  onDelta: (text: string) => void;
  onDone: (meta: ChatStreamDoneMeta) => void;
  onError: (error: ChatStreamErrorPayload) => void;
}