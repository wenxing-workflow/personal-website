import { useMemo } from "react";

// Seamless infinite marquee, driven by a pure CSS animation (compositor thread)
// instead of a per-frame requestAnimationFrame loop. This keeps the main thread
// free, so page transitions stay smooth and there's no jank when navigating.
//
// The track holds the logo sequence FOUR times and animates translateX(0) ->
// translateX(-50%): moving by two copies, after which copies 3–4 are identical
// to 1–2, so the reset is invisible. Two copies are wide enough to fill any
// realistic viewport, so there's never a visible gap.
export default function LogoLoop({
  logos,
  speed = 55, // approx px/second
  direction = "left", // "left" | "right"
  gap = 32,
  logoHeight = 36,
  fade = true,
  scaleOnHover = true,
  ariaLabel = "Technology logos",
}) {
  // Rough duration so all rows scroll at a similar visual speed regardless of
  // item count. (~150px per item, two copies traversed per loop.)
  const duration = useMemo(() => {
    const approxPx = logos.length * 2 * (logoHeight + gap + 70);
    return Math.max(18, Math.round(approxPx / speed));
  }, [logos.length, gap, logoHeight, speed]);

  const seq = useMemo(() => [...logos, ...logos, ...logos, ...logos], [logos]);

  const cls = ["logoloop", fade && "logoloop--fade", scaleOnHover && "logoloop--scale-hover"]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={cls}
      style={{ "--logoloop-gap": `${gap}px`, "--logoloop-logoHeight": `${logoHeight}px`, overflow: "hidden" }}
      role="region"
      aria-label={ariaLabel}
    >
      <div
        className="logoloop__track logoloop__track--css"
        style={{ animationDuration: `${duration}s`, animationDirection: direction === "right" ? "reverse" : "normal" }}
      >
        <ul className="logoloop__list">
          {seq.map((logo, i) => {
            const Icon = logo.Icon;
            return (
              <li className="logoloop__item" key={i} aria-hidden={i >= logos.length}>
                <span className="logoloop__node">
                  <span className="skill-card">
                    <span className="skill-icon" style={{ color: logo.color }}>
                      <Icon size={logoHeight} />
                    </span>
                    <span className="skill-name">{logo.name}</span>
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
