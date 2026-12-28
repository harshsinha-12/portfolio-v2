import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id?: string;
  title: string;
  accent?: string;
  trailing?: React.ReactNode;
  className?: string;
  onMat?: boolean;
  /** "lg" is the larger title used above the full-width pinned sheets. */
  size?: "default" | "lg";
};

export function SectionHeading({
  id,
  title,
  accent,
  trailing,
  className,
  onMat = false,
  size = "default",
}: SectionHeadingProps) {
  const textColor = onMat
    ? "text-[var(--color-heading-on-mat)]"
    : "text-[var(--color-ink)]";
  const accentColor = onMat
    ? "text-[var(--color-on-mat)]"
    : "text-[var(--color-accent)]";
  const ruleColor = onMat ? "bg-[var(--color-on-mat)]" : "bg-[var(--color-accent)]";

  return (
    <div
      className={cn("mb-[var(--space-lg)]", onMat && "text-shadow-on-mat", className)}
    >
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <h2
          id={id}
          className={cn(
            "font-semibold tracking-tight",
            size === "lg" ? "text-[1.625rem] sm:text-[2rem]" : "text-xl sm:text-2xl",
            textColor,
          )}
          style={{ fontFamily: "var(--font-display)" }}
        >
          {title}
          {accent && (
            <>
              {" "}
              <span className={cn("font-hand text-[1.08em]", accentColor)}>{accent}</span>
            </>
          )}
        </h2>
        {trailing}
      </div>
      <div className={cn("mt-2 w-10 rounded-full", size === "lg" ? "h-[3px] sm:w-11" : "h-0.5", ruleColor)} aria-hidden="true" />
    </div>
  );
}
