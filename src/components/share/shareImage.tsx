import { ImageResponse } from "next/og";
import type { ReactNode } from "react";
import { BODY_FONT, loadShareFonts } from "./fonts";
import { SHARE_COLOURS } from "./palette";

// The size every link preview (Telegram, X, LinkedIn) expects.
export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };

// Draws a card on the night sky. ImageResponse knows only a part of CSS: inline styles, and every
// element with several children must be a flex box.
export async function shareImage(card: ReactNode): Promise<ImageResponse> {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: 64,
        backgroundColor: SHARE_COLOURS.night,
        color: SHARE_COLOURS.star,
        fontFamily: BODY_FONT,
      }}
    >
      {card}
    </div>,
    { ...SHARE_IMAGE_SIZE, fonts: await loadShareFonts() },
  );
}
