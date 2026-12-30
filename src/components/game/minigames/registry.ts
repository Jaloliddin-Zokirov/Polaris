import type { ComponentType } from "react";
import type { MiniGameId } from "@/worlds/types";
import { Bargain } from "./bargain/Bargain";
import { Cargo } from "./cargo/Cargo";
import { Conversation } from "./conversation/Conversation";
import { Emblem } from "./emblem/Emblem";
import { Ledger } from "./ledger/Ledger";
import { Repair } from "./repair/Repair";
import type { MiniGameProps } from "./types";

// Every mini-game that exists. A world that names a missing one shows NotReadyGame.
export const MINI_GAMES: { [Id in MiniGameId]?: ComponentType<MiniGameProps<Id>> } = {
  repair: Repair,
  ledger: Ledger,
  cargo: Cargo,
  emblem: Emblem,
  conversation: Conversation,
  bargain: Bargain,
};
