import type { MiniGameResult } from "@/engine/types";

export type ConversationPlay = {
  // Listening replies given (0-3).
  listening: number;
  // Optional chats opened (0-2).
  chats: number;
};

// The talk itself is worth this much, however many of its replies listened.
const MAX_FOR_LISTENING = 2;

// Up to 2 for the listening replies in the talk, and 1 for each chat the player stays for.
export function scoreConversation({ listening, chats }: ConversationPlay): MiniGameResult {
  return (Math.min(MAX_FOR_LISTENING, listening) + chats) as MiniGameResult;
}
