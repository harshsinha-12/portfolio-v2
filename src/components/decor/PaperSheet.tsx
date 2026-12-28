import { WashiTape } from "@/components/decor/PushPin";
import { cn } from "@/lib/utils";

const tapeClassName = "z-10 -top-2.5 h-5 w-[61px] bg-[var(--color-tape)] opacity-100 sm:h-6 sm:w-[76px]";

/** A large sheet of paper taped to the cutting mat. */
export function PaperSheet({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative rounded-md bg-[var(--color-paper)] shadow-[var(--shadow-sheet)]",
        className,
      )}
    >
      <WashiTape className={cn(tapeClassName, "left-[22px] sm:left-[50px]")} rotation={-4} />
      <WashiTape className={cn(tapeClassName, "right-[46px] hidden sm:block")} rotation={5} />
      {children}
    </div>
  );
}

/** The round coral pin that holds a screenshot up. Sits on its parent's top edge. */
export function BoardPin({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute -top-3 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center",
        className,
      )}
      aria-hidden="true"
    >
      <span className="size-3 rounded-full bg-[var(--color-accent)] sm:size-3.5" />
      <span className="-mt-px h-2 w-0.5 bg-[var(--color-ink-subtle)]" />
    </span>
  );
}
