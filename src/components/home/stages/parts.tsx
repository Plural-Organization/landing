import { Segmented, SegmentedItem } from "@/components/lime/ui/segmented";
import { cn } from "@/lib/lime/utils";

/** The two states a drawing compares: how it is today, and how it is in Plural. */
export function BeforeAfter({ label, before, after, on, onChange }: { label: string; before: string; after: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <Segmented aria-label={label} value={on ? "after" : "before"} onValueChange={(v) => onChange(v === "after")}>
      <SegmentedItem value="before">{before}</SegmentedItem>
      <SegmentedItem value="after">{after}</SegmentedItem>
    </Segmented>
  );
}

/** One line under a drawing that says what it shows. Both states keep their place, so nothing below jumps. */
export function Notes({ on, before, after, className }: { on: boolean; before: string; after: string; className?: string }) {
  return (
    <div className={cn("grid max-w-xl", className)}>
      {[before, after].map((text, k) => (
        <p key={text} aria-hidden={on !== (k === 1)} className={cn("col-start-1 row-start-1 text-base text-fg-2 text-pretty transition-opacity duration-300", on === (k === 1) ? "opacity-100" : "opacity-0")}>{text}</p>
      ))}
    </div>
  );
}
