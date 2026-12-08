interface SectionHeadingProps {
  accent: string;
  rest: string;
  accentTone?: "muted-pink" | "soft-gray" | "white";
  restTone?: "main" | "soft-gray" | "white";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  accent,
  rest,
  accentTone = "soft-gray",
  restTone = "soft-gray",
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const accentColor =
    accentTone === "muted-pink"
      ? "text-muted-pink"
      : accentTone === "white"
        ? "text-white"
        : "text-text-soft";

  const restColor =
    restTone === "main"
      ? "text-text-main"
      : restTone === "white"
        ? "text-white"
        : "text-text-soft";

  return (
    <h2
      className={`text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.18] tracking-[-0.02em] font-semibold ${
        align === "center" ? "text-center" : "text-left"
      } ${className}`}
    >
      <span className={`font-accent ${accentColor}`}>{accent}</span>{" "}
      <span className={restColor}>{rest}</span>
    </h2>
  );
}
