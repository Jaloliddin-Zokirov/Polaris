import { describe, expect, it } from "vitest";
import { scoreConversation } from "./scoreConversation";
import { ROUNDS } from "./talk";

describe("scoreConversation", () => {
  it("gives 0 for leaving at once", () => {
    expect(scoreConversation({ listening: 0, chats: 0 })).toBe(0);
  });

  it("gives up to 2 for listening and 1 for each chat", () => {
    expect(scoreConversation({ listening: 1, chats: 0 })).toBe(1);
    expect(scoreConversation({ listening: 3, chats: 0 })).toBe(2);
    expect(scoreConversation({ listening: 0, chats: 2 })).toBe(2);
    expect(scoreConversation({ listening: 3, chats: 1 })).toBe(3);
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
