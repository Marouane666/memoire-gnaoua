/**
 * Le rythme des qraqeb en 12 temps (trois groupes de quatre, accent ternaire).
 * Purement décoratif.
 */
const ACCENTS = [1, 0, 0.5, 0.7, 1, 0, 0.5, 0.7, 1, 0, 0.5, 0.7];

export function QraqebRhythm({
  className = "",
  color = "var(--color-ochre)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div aria-hidden className={`flex h-10 items-end gap-[5px] ${className}`}>
      {ACCENTS.map((a, i) => (
        <span
          key={i}
          className="qraqeb-beat block w-[3px] rounded-full"
          style={{
            height: `${30 + a * 70}%`,
            background: a === 0 ? "rgba(243,237,211,0.18)" : color,
            animationDelay: `${i * 125}ms`,
            animationDuration: "1.5s",
          }}
        />
      ))}
    </div>
  );
}
