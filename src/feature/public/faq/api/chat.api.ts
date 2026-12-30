import { publicFetch } from "@/src/lib/api/client";
import { PUBLIC_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  ChatFeedbackRequest,
  ChatRequest,
  ChatStreamDoneMeta,
  ChatStreamErrorPayload,
  StreamChatCallbacks,
} from "../types/chat.types";

interface ParsedSseEvent {
  event: string;
  data: string;
}

function toPublicProxyUrl(endpoint: string): string {
  if (endpoint.startsWith("/")) return endpoint;
  return `/api/server/public/${endpoint.replace(/^\/+/, "")}`;
}

function parseSseBlock(block: string): ParsedSseEvent | null {
  const lines = block.split(/\r?\n/);
  let event = "message";
  const dataLines: string[] = [];

  for (const line of lines) {
    if (!line || line.startsWith(":")) continue;
    if (line.startsWith("event:")) {
      event = line.slice("event:".length).trim();
    } else if (line.startsWith("data:")) {
      dataLines.push(line.slice("data:".length).trimStart());
    }
  }

  if (dataLines.length === 0) return null;
  return { event, data: dataLines.join("\n") };
}

function parseJsonPayload<T>(raw: string): T | null {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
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

export async function streamChatMessage(
  payload: ChatRequest,
  callbacks: StreamChatCallbacks,
  signal?: AbortSignal,
): Promise<void> {
  let doneMeta: ChatStreamDoneMeta | null = null;
  let receivedErrorEvent = false;

  try {
    const response = await fetch(
      toPublicProxyUrl(PUBLIC_ENDPOINTS.chat.create),
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream",
        },
        body: JSON.stringify(payload),
        signal,
      },
    );

    if (!response.ok) {
      let message = "Unable to get a response right now.";
      const bodyText = await response.text().catch(() => "");
      const parsedError = parseJsonPayload<{
        message?: string;
        detail?: string;
      }>(bodyText);

      if (parsedError?.message) {
        message = parsedError.message;
      } else if (typeof parsedError?.detail === "string") {
        message = parsedError.detail;
      } else if (bodyText.trim()) {
        message = bodyText.trim();
      }

      callbacks.onError({
        code: `HTTP_${response.status}`,
        message,
      });
      return;
    }

    if (!response.body) {
      callbacks.onError({
        code: "EMPTY_STREAM",
        message: "The chat assistant returned an empty response.",
      });
      return;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    const dispatchBlock = (block: string) => {
      const parsed = parseSseBlock(block);
      if (!parsed) return;

      if (parsed.event === "delta") {
        const delta = parseJsonPayload<{ text?: string }>(parsed.data);
        if (typeof delta?.text === "string" && delta.text.length > 0) {
          callbacks.onDelta(delta.text);
        }
        return;
      }

      if (parsed.event === "done") {
        const meta = parseJsonPayload<{
          conversation_id?: string;
          message_id?: string;
        }>(parsed.data);

        if (meta?.conversation_id && meta?.message_id) {
          doneMeta = {
            conversationId: meta.conversation_id,
            messageId: meta.message_id,
          };
        }
        return;
      }

      if (parsed.event === "error") {
        receivedErrorEvent = true;
        const errPayload = parseJsonPayload<ChatStreamErrorPayload>(parsed.data);
        callbacks.onError({
          code: errPayload?.code ?? "CHAT_UNAVAILABLE",
          message:
            errPayload?.message?.trim() ||
            "The chat assistant is temporarily unavailable.",
        });
      }
    };

    while (true) {
      const { value, done } = await reader.read();
      if (signal?.aborted) {
        await reader.cancel().catch(() => undefined);
        return;
      }

      if (value) {
        buffer += decoder.decode(value, { stream: true });
      }

      const blocks = buffer.split(/\r?\n\r?\n/);
      buffer = blocks.pop() ?? "";

      for (const block of blocks) {
        dispatchBlock(block);
      }

      if (done) {
        buffer += decoder.decode();
        if (buffer.trim()) {
          dispatchBlock(buffer);
        }
        break;
      }
    }

    if (signal?.aborted || receivedErrorEvent) return;

    if (doneMeta) {
      callbacks.onDone(doneMeta);
    } else {
      callbacks.onError({
        code: "INCOMPLETE_STREAM",
        message: "The chat stream ended before completing.",
      });
    }
  } catch (err) {
    if (signal?.aborted) return;
    callbacks.onError({
      code: "STREAM_ERROR",
      message:
        err instanceof Error
          ? err.message.trim() || "Unable to get a response right now."
          : "Unable to get a response right now.",
    });
  }
}