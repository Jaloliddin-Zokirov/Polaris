import type { MiniGameTexts } from "@/worlds/types";
import { fillText } from "../fillText";
import type { SealShape } from "./seals";

// The seals are drawings, so without these words a screen reader user cannot compare them.
export function describeSeal(texts: MiniGameTexts["cargo"], { points, dots, turn }: SealShape) {
  const shape = fillText(texts.sealShape, { points, dots });
  return turn === 0 ? shape : `${shape} ${texts.sealTurned}`;
}
