// The picture on the caravan's card: a low sun, two lines of dunes and three camels.
const CAMEL_BODY =
  "M4 17C4 12 8 11 10 12C11 5 15 5 16 12C18 13 19 13 20 12C21 5 25 5 26 12L30 13L33 6" +
  "C34 3 37 3 39 5L41 7L36 9L33 17C32 19 30 20 28 20H8C5 20 4 19 4 17Z";
const CAMEL_LEGS = "M9 19L7 31M13 19L14 31M24 19L22 31M28 19L30 31";

// Where the camels stand on the near dune, from the last to the leader.
const CAMELS = [
  "translate(150 101) scale(0.8)",
  "translate(196 96) scale(0.9)",
  "translate(248 89)",
];

export function CaravanHorizon() {
  return (
    <svg
      viewBox="0 0 400 200"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="size-full"
    >
      <circle cx="296" cy="96" r="46" className="fill-accent/25" />
      <circle cx="296" cy="96" r="30" className="fill-accent/60" />
      <g className="fill-star">
        <circle cx="52" cy="34" r="1.5" />
        <circle cx="120" cy="56" r="1" />
        <circle cx="190" cy="26" r="1.2" />
        <circle cx="360" cy="30" r="1" />
      </g>
      <path d="M0 132C70 100 120 108 180 126S300 96 400 112V200H0Z" className="fill-raised" />
      <g className="fill-accent stroke-accent">
        {CAMELS.map((place) => (
          <g key={place} transform={place}>
            <path d={CAMEL_BODY} />
            <path d={CAMEL_LEGS} className="fill-none" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}
      </g>
      <path d="M0 160C80 128 170 118 250 120S350 150 400 146V200H0Z" className="fill-night" />
    </svg>
  );
}
