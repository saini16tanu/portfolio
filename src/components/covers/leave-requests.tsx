import { Check } from "lucide-react";

const REQUESTS = [
  { type: "Casual leave", days: "2 days" },
  { type: "Sick leave", days: "1 day" },
  { type: "Earned leave", days: "3 days" },
];

/** Leave requests going from "pending" to approved ✓, one after another (pure CSS loop). */
export default function LeaveRequestsCover() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#0c0a0e] px-6">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "radial-gradient(70% 60% at 20% 10%, rgb(140 47 85 / 0.35), transparent 70%), radial-gradient(60% 60% at 90% 100%, rgb(185 166 255 / 0.18), transparent 70%)" }}
      />
      <ul className="relative w-full max-w-[300px] space-y-2">
        {REQUESTS.map((r, i) => (
          <li
            key={i}
            className="leave-row flex items-center justify-between gap-3 rounded-lg border border-border bg-card/90 px-3 py-2"
            style={{ animationDelay: `${i * 0.25}s` }}
          >
            <span className="min-w-0 truncate text-xs text-foreground/90 sm:text-sm">
              {r.type} <span className="text-muted-foreground">· {r.days}</span>
            </span>
            <span className="relative h-6 w-[84px] shrink-0 text-xs">
              <span className="leave-pending absolute inset-0 flex items-center justify-center rounded-full border border-dashed border-peach/70 text-peach" style={{ animationDelay: `${0.6 + i * 0.9}s` }}>
                pending
              </span>
              <span className="leave-ok absolute inset-0 flex items-center justify-center gap-1 rounded-full bg-lav/20 text-lav" style={{ animationDelay: `${0.6 + i * 0.9}s` }}>
                <Check size={12} strokeWidth={3} /> approved
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
