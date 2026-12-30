import type { ComponentType } from "react";
import type { MiniGameId } from "@/worlds/types";
import type { MiniGameProps } from "./types";

// Every mini-game that exists. A world that names a missing one shows NotReadyGame.
export const MINI_GAMES: Partial<Record<MiniGameId, ComponentType<MiniGameProps>>> = {};
