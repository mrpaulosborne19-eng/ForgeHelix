import { locations } from "@/content/site";

/**
 * A running ribbon of service-area locations between hero and the rest of the
 * site. Pauses on hover. Uses CSS keyframes so it runs off the main thread.
 */
export function Marquee() {
  const items = [...locations, "Built in the Rockies"];
  return (
    <div className="fh-marquee" aria-hidden>
      <div className="fh-marquee-track">
        {items.map((label, i) => (
          <span key={`a-${i}`}>
            {label === "Built in the Rockies" ? (
              <em>{label}</em>
            ) : (
              label
            )}
          </span>
        ))}
        {items.map((label, i) => (
          <span key={`b-${i}`}>
            {label === "Built in the Rockies" ? (
              <em>{label}</em>
            ) : (
              label
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
