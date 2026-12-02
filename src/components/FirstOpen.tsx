// Plural Code is not notarized yet, so Gatekeeper stops it the first time. A native disclosure: it works without
// JavaScript and stays out of the way once someone has opened the app.
export default function FirstOpen({ className = "" }: { className?: string }) {
  return (
    <details className={`first-open group text-sm text-muted ${className}`}>
      <summary className="mx-auto inline-flex min-h-6 cursor-pointer list-none items-center gap-1.5 rounded-full px-2 text-muted hover:text-foreground [&::-webkit-details-marker]:hidden">
        First time opening?
        <span aria-hidden="true" className="text-xs transition-transform group-open:rotate-90">›</span>
      </summary>
      <p className="mx-auto mt-2 max-w-sm text-left leading-relaxed text-pretty">
        Plural Code is not notarized yet, so macOS warns you the first time. Right-click the app in Applications and choose{" "}
        <strong className="font-medium text-foreground">Open</strong>. Or open System Settings, go to Privacy &amp; Security and click{" "}
        <strong className="font-medium text-foreground">Open Anyway</strong>.
      </p>
    </details>
  );
}
