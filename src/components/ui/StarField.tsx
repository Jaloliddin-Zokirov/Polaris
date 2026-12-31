import { createStars } from "./starPositions";

// The shared background of every page: a night sky drawn like a star atlas, with the pole star
// (Polaris) and the circles of the map around it.
//
// Why it is cheap on phones: the sky is one SVG that is painted once and never changes. Only a
// handful of tiny stars twinkle, and they animate opacity alone, which the browser does without
// repainting. Under reduced motion they stand still (see src/styles/base.css).

const STILL_STARS = createStars(140, 7);
const TWINKLING_STARS = createStars(14, 21);

// The drawing is 1000 x 1000 units and is scaled to cover the screen.
const POLE = { x: 500, y: 260 };
const RING_RADII = [70, 150, 250, 370, 510, 670, 850];
const HOUR_LINE_COUNT = 12;
const POLE_STAR_SIZE = 11; // from the centre of the pole star to the tip of a ray

const innerRadius = RING_RADII[0];
const outerRadius = RING_RADII[RING_RADII.length - 1];

// Straight lines from the innermost circle to the outermost one, like the hour lines of an atlas.
const HOUR_LINES = Array.from({ length: HOUR_LINE_COUNT }, (_, index) => {
  const angle = (index / HOUR_LINE_COUNT) * Math.PI * 2;
  const point = (radius: number) => ({
    x: Math.round(POLE.x + Math.cos(angle) * radius),
    y: Math.round(POLE.y + Math.sin(angle) * radius),
  });
  return { from: point(innerRadius), to: point(outerRadius) };
});

// The pole star is a four-pointed spark: four rays whose sides curve in towards the centre.
const size = POLE_STAR_SIZE;
const POLE_STAR_PATH =
  `M${POLE.x} ${POLE.y - size} Q${POLE.x} ${POLE.y} ${POLE.x + size} ${POLE.y} ` +
  `Q${POLE.x} ${POLE.y} ${POLE.x} ${POLE.y + size} Q${POLE.x} ${POLE.y} ${POLE.x - size} ${POLE.y} ` +
  `Q${POLE.x} ${POLE.y} ${POLE.x} ${POLE.y - size}Z`;

export function StarField() {
  return (
    <div
      aria-hidden="true"
      // h-lvh: the tallest the phone screen can be, so nothing jumps when the address bar hides.
      className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh overflow-hidden bg-night bg-sky"
    >
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        <g className="fill-none stroke-star/10" strokeWidth={1} vectorEffect="non-scaling-stroke">
          {RING_RADII.map((radius, index) => (
            <circle
              key={radius}
              cx={POLE.x}
              cy={POLE.y}
              r={radius}
              // Every second circle is dashed, as on printed star maps.
              strokeDasharray={index % 2 === 1 ? "2 6" : undefined}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {HOUR_LINES.map(({ from, to }) => (
            <line
              key={`${to.x}-${to.y}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              className="stroke-star/5"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>

        <g className="fill-star">
          {STILL_STARS.map((star) => (
            <circle
              key={`${star.x}-${star.y}`}
              cx={star.x}
              cy={star.y}
              r={star.radius}
              opacity={star.opacity}
            />
          ))}
          {/* On a phone the pole star ends up behind the text, so it is dimmed there. */}
          <path d={POLE_STAR_PATH} className="fill-accent-strong opacity-40 sm:opacity-100" />
        </g>
      </svg>

      {TWINKLING_STARS.map((star) => (
        <span
          key={`${star.x}-${star.y}`}
          className="absolute size-0.5 animate-twinkle rounded-pill bg-star"
          style={{
            left: `${star.x / 10}%`,
            top: `${star.y / 10}%`,
            // A negative delay starts each star at a different point of the same animation.
            animationDelay: `calc(var(--duration-twinkle) * -${star.phase})`,
          }}
        />
      ))}
    </div>
  );
}
