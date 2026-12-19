"use client";

import { useCallback, useRef, useState } from "react";

import { streamChatMessage, submitChatFeedback } from "../api/chat.api";
import { chatMessageSchema } from "../schemas/chat.schema";
import type { ChatFeedback, ChatUiMessage } from "../types/chat.types";
import type { Language } from "../types/faq.types";

function createLocalId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function useFaqChat(language?: Language) {
  const [messages, setMessages] = useState<ChatUiMessage[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [inputError, setInputError] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  const stopStreaming = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsStreaming(false);
    setMessages((prev) =>
      prev.map((m) => (m.isStreaming ? { ...m, isStreaming: false } : m)),
    );
  }, []);

  const sendMessage = useCallback(
    async (rawMessage: string) => {
      setInputError(null);

      const parsed = chatMessageSchema.safeParse({ message: rawMessage });
      if (!parsed.success) {
        setInputError(
          parsed.error.issues[0]?.message ?? "Please enter a valid question.",
        );
        return false;
      }

      if (isStreaming) {
        stopStreaming();
      }

      const userMessage: ChatUiMessage = {
        id: createLocalId(),
        role: "user",
        content: parsed.data.message,
      };

      const assistantId = createLocalId();
      const assistantPlaceholder: ChatUiMessage = {
        id: assistantId,
        role: "assistant",
        content: "",
        isStreaming: true,
      };

      setMessages((prev) => [...prev, userMessage, assistantPlaceholder]);
      setIsStreaming(true);

      const controller = new AbortController();
      abortControllerRef.current = controller;

      await streamChatMessage(
        {
          message: parsed.data.message,
          conversation_id: conversationId,
          language: language ?? null,
        },
        {
          onChunk: (chunk) => {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? { ...m, content: m.content + chunk }
                  : m,
              ),
            );
          },
          onComplete: ({ conversationId: nextConvId, messageId }) => {
            setConversationId(nextConvId);
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? {
                      ...m,
                      backendMessageId: messageId,
                      isStreaming: false,
                    }
                  : m,
              ),
            );
            setIsStreaming(false);
            abortControllerRef.current = null;
          },
          onError: (err) => {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? {
                      ...m,
                      isStreaming: false,
                      error:
                        err.message.trim() ||
                        "Unable to get a response right now.",
                    }
                  : m,
              ),
            );
            setIsStreaming(false);
            abortControllerRef.current = null;
          },
        },
        controller.signal,
      );

      return true;
    },
    [conversationId, isStreaming, language, stopStreaming],
  );

  const sendFeedback = useCallback(
    async (localMessageId: string, feedback: ChatFeedback) => {
      const target = messages.find((m) => m.id === localMessageId);
      if (!target || !target.backendMessageId || !conversationId) return;

      const previousFeedback = target.feedback ?? null;

      // Optimistic update
      setMessages((prev) =>
        prev.map((m) =>
          m.id === localMessageId ? { ...m, feedback } : m,
        ),
      );

      try {
        await submitChatFeedback(conversationId, target.backendMessageId, {
          feedback,
        });
      } catch {
        // Revert on failure
        setMessages((prev) =>
          prev.map((m) =>
            m.id === localMessageId ? { ...m, feedback: previousFeedback } : m,
          ),
        );
      }
    },
    [conversationId, messages],
  );

  const resetConversation = useCallback(() => {
    stopStreaming();
    setMessages([]);
    setConversationId(null);
    setInputError(null);
  }, [stopStreaming]);

  return {
    messages,
    conversationId,
    isStreaming,
    inputError,
    sendMessage,
    stopStreaming,
    sendFeedback,
    resetConversation,
  };
}