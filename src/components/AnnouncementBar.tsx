const MESSAGE = "We are launching something big";
const SUB = "Stay tuned";

export function AnnouncementBar() {
  const groups = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div className="relative overflow-hidden border-b border-neutral-800 bg-neutral-900 py-2 text-white">
      <p className="sr-only">
        {MESSAGE}. {SUB}.
      </p>
      <div
        aria-hidden
        className="flex w-max animate-marquee items-center whitespace-nowrap"
        style={{ animationDuration: "42s" }}
      >
        {groups.map((i) => (
          <span
            key={i}
            className="flex items-center gap-6 pr-6 text-[11px] font-medium uppercase tracking-[0.18em]"
          >
            <span>{MESSAGE}</span>
            <span className="text-neutral-500">✦</span>
            <span>{SUB}</span>
            <span className="text-neutral-500">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
