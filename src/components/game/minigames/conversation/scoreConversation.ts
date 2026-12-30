import type { MiniGameResult } from "@/engine/types";

export type ConversationPlay = {
  // Listening replies given (0-3).
  listening: number;
  // Optional chats opened (0-2).
  chats: number;
};

// One point for every listening reply and every chat, up to 4.
export function scoreConversation({ listening, chats }: ConversationPlay): MiniGameResult {
  return Math.min(4, listening + chats) as MiniGameResult;
}
