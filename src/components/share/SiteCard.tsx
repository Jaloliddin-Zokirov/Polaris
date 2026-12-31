import { sparkPath } from "@/components/result/logic/starGeometry";
import { DISPLAY_FONT } from "./fonts";
import { SHARE_COLOURS } from "./palette";

type SiteCardProps = {
  siteName: string;
  title: string;
  text: string;
};

// The share image of the hub and the pages under it. It does not give the surprise away.
export function SiteCard({ siteName, title, text }: SiteCardProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        textAlign: "center",
      }}
    >
      <svg width="120" height="120" viewBox="0 0 24 24">
        <path d={sparkPath({ x: 12, y: 12 })} fill={SHARE_COLOURS["accent-strong"]} />
      </svg>
      <div style={{ marginTop: 16, fontSize: 36, color: SHARE_COLOURS.accent }}>{siteName}</div>
      <div style={{ marginTop: 24, fontFamily: DISPLAY_FONT, fontSize: 88, fontWeight: 600 }}>
        {title}
      </div>
      <div style={{ marginTop: 16, fontSize: 34, color: SHARE_COLOURS["star-soft"] }}>{text}</div>
    </div>
  );
}
