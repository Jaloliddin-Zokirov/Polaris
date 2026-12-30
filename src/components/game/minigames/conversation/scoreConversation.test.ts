import { describe, expect, it } from "vitest";
import { scoreConversation } from "./scoreConversation";
import { ROUNDS } from "./talk";

describe("scoreConversation", () => {
  it("gives 0 for leaving at once", () => {
    expect(scoreConversation({ listening: 0, chats: 0 })).toBe(0);
  });

  it("adds listening replies and chats, up to 4", () => {
    expect(scoreConversation({ listening: 2, chats: 0 })).toBe(2);
    expect(scoreConversation({ listening: 0, chats: 2 })).toBe(2);
    expect(scoreConversation({ listening: 3, chats: 2 })).toBe(4);
  });
});

describe("talk", () => {
  it("has one listening reply per round, never twice in the same place", () => {
    const places = ROUNDS.map((round) => round.replies.findIndex((reply) => reply.listens));
    for (const round of ROUNDS) {
      expect(round.replies.filter((reply) => reply.listens)).toHaveLength(1);
    }
    expect(new Set(places).size).toBe(ROUNDS.length);
  });
});
