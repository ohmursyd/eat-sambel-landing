import ChiliMark from "./ChiliMark";

/**
 * Signature detail for Eat Sambel: a 1-3 chili spice-level indicator,
 * used next to every product instead of a colored text badge.
 */
export function spiceLevelFor(slug: string, name: string): 1 | 2 | 3 {
  const text = `${slug} ${name}`.toLowerCase();
  if (text.includes("extra") || text.includes("gila")) return 3;
  if (text.includes("original") || text.includes("bilis")) return 2;
  return 2;
}

export default function SpiceLevel({ level }: { level: 1 | 2 | 3 }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Tahap pedas ${level} dari 3`}>
      {[1, 2, 3].map((n) => (
        <ChiliMark
          key={n}
          className={`h-3.5 w-3.5 ${n <= level ? "text-accent" : "text-text-muted opacity-25"}`}
        />
      ))}
    </div>
  );
}
