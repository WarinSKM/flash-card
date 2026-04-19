import { cn } from "@/lib/cn";

interface ProgressBarProps {
  value: number;
  className?: string;
}

export default function ProgressBar({ value, className }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div
      className={cn(
        "h-100 w-800 overflow-hidden rounded-full border-2 border-neutral-900 bg-neutral-0",
        className,
      )}
    >
      {clamped > 0 && (
        <div
          className="h-full rounded-full bg-neutral-900 transition-all"
          style={{ width: `${clamped}%` }}
        />
      )}
    </div>
  );
}
