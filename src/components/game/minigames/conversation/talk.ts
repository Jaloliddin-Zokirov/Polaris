// The shape of the talk: which words answer which, and which reply listens. The words themselves
// come from the world. The listening reply sits in a different place each round.
import type { MiniGameTexts } from "@/worlds/types";

type TextKey = keyof MiniGameTexts["conversation"];

export type Reply = {
  reply: TextKey;
  // What the companion says back.
  answer: TextKey;
  listens?: boolean;
};

export type Round = {
  line: TextKey;
  replies: readonly Reply[];
};

export const ROUNDS: readonly Round[] = [
  {
    line: "line1",
    replies: [
      { reply: "reply1a", answer: "answer1a" },
      { reply: "reply1b", answer: "answer1b", listens: true },
      { reply: "reply1c", answer: "answer1c" },
    ],
  },
  {
    line: "line2",
    replies: [
      { reply: "reply2a", answer: "answer2a" },
      { reply: "reply2b", answer: "answer2b" },
      { reply: "reply2c", answer: "answer2c", listens: true },
    ],
  },
  {
    line: "line3",
    replies: [
      { reply: "reply3a", answer: "answer3a", listens: true },
      { reply: "reply3b", answer: "answer3b" },
      { reply: "reply3c", answer: "answer3c" },
    ],
  },
];

// Others at the fire whom the player may sit with afterwards.
export const CHATS: readonly { button: TextKey; line: TextKey }[] = [
  { button: "chat1Button", line: "chat1Line" },
  { button: "chat2Button", line: "chat2Line" },
];
