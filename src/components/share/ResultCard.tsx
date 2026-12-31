import type { Axis, AxisTotals } from "@/engine/types";
import { DISPLAY_FONT } from "./fonts";
import { SHARE_COLOURS, type Accent } from "./palette";
import { StarChart } from "./StarChart";

export type ResultCardFact = { label: string; value: string };

type ResultCardProps = {
  siteName: string;
  heading: string;
  // Up to two labelled lines: the brightest stars and the closest kind of work.
  facts: ResultCardFact[];
  invite: string;
  totals: AxisTotals;
  brightest: readonly Axis[];
  colours: Accent;
};

// The share image of one result: words on the left, the shape of the sky on the right.
export function ResultCard(props: ResultCardProps) {
  const { siteName, heading, facts, invite, totals, brightest, colours } = props;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 600,
          height: "100%",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 32, color: colours.accent }}>{siteName}</div>
          <div
            style={{
              marginTop: 8,
              fontFamily: DISPLAY_FONT,
              fontSize: 60,
              fontWeight: 600,
              lineHeight: 1.1,
            }}
          >
            {heading}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {facts.map(({ label, value }) => (
            <div key={label} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 24, color: SHARE_COLOURS["star-muted"] }}>{label}</div>
              <div style={{ fontSize: 38, fontWeight: 600, lineHeight: 1.25 }}>{value}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 28, color: SHARE_COLOURS["star-soft"] }}>{invite}</div>
      </div>
      <StarChart totals={totals} brightest={brightest} colours={colours} size={424} />
    </div>
  );
}
