"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Bot, LoaderCircle, RotateCcw, Send, Square, X } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { useLanguage } from "@/src/providers";

import { useFaqChat } from "../../hooks/useFaqChat";
import { CHATBOT_MAX_MESSAGE_LENGTH } from "../../schemas/chat.schema";
import type { Language } from "../../types/faq.types";
import AiChatMessage from "./AiChatMessage";
import AiSuggestedQuestions from "./AiSuggestedQuestions";

type AiChatPanelProps = {
  onClose: () => void;
  language?: Language;
};

export default function AiChatPanel({ onClose, language }: AiChatPanelProps) {
  const { t } = useLanguage();
  const c = t.faq.ai;

  const {
    messages,
    isStreaming,
    inputError,
    sendMessage,
    stopStreaming,
    sendFeedback,
    resetConversation,
  } = useFaqChat(language);

  const [input, setInput] = useState("");
  const thread = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (thread.current) {
      thread.current.scrollTop = thread.current.scrollHeight;
    }
  }, [messages, isStreaming]);

  useEffect(() => {
    return () => {
      stopStreaming();
    };
  }, [stopStreaming]);

  async function handleSend(question: string) {
    const sent = await sendMessage(question);
    if (sent) {
      setInput("");
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void handleSend(input);
  }

  const lastMessage = messages[messages.length - 1];
  const showThinkingStatus =
    isStreaming &&
    (!lastMessage || lastMessage.role !== "assistant" || !lastMessage.content);

  return (
    <section
      id="faq-ai-panel"
      aria-labelledby="faq-ai-title"
      className="overflow-hidden rounded-[28px] border border-accent/35 bg-surface shadow-[0_25px_60px_-35px_rgba(0,0,0,0.5)]"
    >
      <header className="flex items-center gap-2 border-b border-border bg-primary p-5 text-primary-foreground">
        <Bot className="size-6 shrink-0 text-accent" aria-hidden="true" />
        <h2 id="faq-ai-title" className="min-w-0 flex-1 truncate font-serif text-xl">
          {c.assistant}
        </h2>
        {messages.length > 0 && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={resetConversation}
            aria-label="Reset conversation"
            className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
          </Button>
        )}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onClose}
          aria-label={c.close}
          className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
        >
          <X className="size-4" aria-hidden="true" />
        </Button>
      </header>

      <div
        ref={thread}
        role="log"
        aria-label={c.conversation}
        aria-live="polite"
        aria-relevant="additions text"
        className="max-h-96 space-y-5 overflow-y-auto overscroll-contain p-5"
      >
        <AiChatMessage
          message={{
            id: "welcome",
            role: "assistant",
            content: c.welcome,
          }}
        />

        {messages.map((message) => (
          <AiChatMessage
            key={message.id}
            message={message}
            onFeedback={sendFeedback}
            onSelectPrompt={(question) => void handleSend(question)}
          />
        ))}

        {showThinkingStatus && (
          <p
            role="status"
            className="flex items-center gap-2 text-xs text-secondary"
          >
            <LoaderCircle
              className="size-4 animate-spin text-accent motion-reduce:animate-none"
              aria-hidden="true"
            />
            {c.thinking}
          </p>
        )}
      </div>

      {!messages.length && (
        <div className="px-5 pb-5">
          <AiSuggestedQuestions
            onSelect={(question) => void handleSend(question)}
            disabled={isStreaming}
          />
        </div>
      )}

      {inputError && (
        <p
          role="alert"
          className="mx-5 mb-4 rounded-xl border border-destructive/20 bg-destructive/5 p-3 text-xs leading-6 text-destructive"
        >
          {inputError}
        </p>
      )}

      <form onSubmit={submit} noValidate className="border-t border-border p-5">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="faq-ai-input" className="text-xs">
            {c.inputLabel}
          </Label>
          <span className="font-mono text-[10px] text-secondary">
            {input.length}/{CHATBOT_MAX_MESSAGE_LENGTH}
          </span>
        </div>

        <div className="mt-3 flex gap-2">
          <Input
            id="faq-ai-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={CHATBOT_MAX_MESSAGE_LENGTH}
            autoComplete="off"
            placeholder={c.placeholder}
            disabled={isStreaming}
            className="min-w-0 flex-1 rounded-xl"
          />

          {isStreaming ? (
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={stopStreaming}
              aria-label="Stop generating"
              className="size-11 shrink-0 rounded-xl"
            >
              <Square className="size-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim()}
              aria-label={c.send}
              className="size-11 shrink-0 rounded-xl"
            >
              <Send className="size-4" aria-hidden="true" />
            </Button>
          )}
        </div>

        <p className="mt-3 text-[10px] leading-5 text-secondary">{c.note}</p>
      </form>
    </section>
  );
}