import { z } from "zod";

export const CHATBOT_MAX_MESSAGE_LENGTH = 1000;

export const chatMessageSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, "Please enter a question.")
    .max(
      CHATBOT_MAX_MESSAGE_LENGTH,
      `Message must be ${CHATBOT_MAX_MESSAGE_LENGTH} characters or fewer.`,
    ),
});

export type ChatMessageInput = z.infer<typeof chatMessageSchema>;