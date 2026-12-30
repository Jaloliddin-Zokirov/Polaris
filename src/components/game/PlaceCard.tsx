"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { SceneCard } from "./SceneCard";

type PlaceCardProps = {
  title: string;
  text: string;
  takeFocus: boolean;
  children: ReactNode;
};

// An arrival: a breather between decisions.
export function PlaceCard({ children, ...sceneProps }: PlaceCardProps) {
  const t = useTranslations("Game");

  return (
    <SceneCard {...sceneProps} label={t("arrived")} variant="accent">
      {children}
    </SceneCard>
  );
}
