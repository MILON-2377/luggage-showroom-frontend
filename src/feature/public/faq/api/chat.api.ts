import { publicFetch } from "@/src/lib/api/client";
import { PUBLIC_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  ChatFeedbackRequest,
  ChatRequest,
  ChatResponse,
  StreamChatCallbacks,
} from "../types/chat.types";

export function sendChatMessage(
  payload: ChatRequest,
  signal?: AbortSignal,
): Promise<ChatResponse> {
  return publicFetch<ChatResponse>(PUBLIC_ENDPOINTS.chat.create, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal,
  });
}

export function submitChatFeedback(
  conversationId: string,
  messageId: string,
  payload: ChatFeedbackRequest,
): Promise<void> {
  return publicFetch<void>(
    PUBLIC_ENDPOINTS.chat.feedback(conversationId, messageId),
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    },
  );
}

/**
 * Stream-ready adapter.
 * Today: calls POST /chat and emits the answer progressively in small chunks.
 * Future: replace internals with ReadableStream / SSE reader without touching hooks or UI.
 */
export async function streamChatMessage(
  payload: ChatRequest,
  callbacks: StreamChatCallbacks,
  signal?: AbortSignal,
): Promise<void> {
  try {
    const res = await sendChatMessage(payload, signal);

    if (signal?.aborted) return;

    const chunks = res.answer.match(/\S+\s*/g) ?? [res.answer];

    for (const chunk of chunks) {
      if (signal?.aborted) return;
      callbacks.onChunk(chunk);
      await new Promise<void>((resolve) => {
        const timer = setTimeout(resolve, 18);
        signal?.addEventListener(
          "abort",
          () => {
            clearTimeout(timer);
            resolve();
          },
          { once: true },
        );
      });
    }

    if (!signal?.aborted) {
      callbacks.onComplete({
        conversationId: res.conversation_id,
        messageId: res.message_id,
      });
    }
  } catch (err) {
    if (signal?.aborted) return;
    callbacks.onError(
      err instanceof Error ? err : new Error("Unable to get a response right now."),
    );
  }
}