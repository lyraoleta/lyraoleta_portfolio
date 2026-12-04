// Abstract, decorative cover art for each work card. Not a reproduction of the actual samples.
export default function Cover({ variant }: { variant: number }) {
  if (variant === 0)
    return (
      <div className="relative w-4/5">
        <div className="absolute left-0 right-0 top-1/2 h-1 bg-white" />
        <div className="relative flex items-center justify-between">
          {["bg-orange", "bg-white", "bg-orange", "bg-white"].map((c, i) => (
            <div key={i} className={`flex size-14 items-center justify-center rounded-full border-4 border-ink ${c} ${i % 2 ? "translate-y-10" : "-translate-y-10"}`}><span className="size-3 rounded-full bg-ink" /></div>
          ))}
        </div>
      </div>
    );
  if (variant === 1)
    return (
      <div className="relative h-4/5 w-3/5">
        <div className="absolute inset-y-2 left-0 w-2/3 -rotate-12 border-2 border-ink bg-blue" />
        <div className="absolute inset-y-0 right-0 flex w-2/3 rotate-6 flex-col gap-3 border-2 border-ink bg-paper p-4 shadow-[8px_8px_0_#111317]">
          <span className="h-1/2 bg-ink" /><span className="h-3 w-full bg-ink" /><span className="h-3 w-2/3 bg-blue" />
        </div>
      </div>
    );
  if (variant === 2)
    return (
      <div className="grid w-3/5 max-w-64 grid-cols-3 gap-2">
        {["bg-blue", "bg-paper", "bg-orange", "bg-orange", "bg-blue", "bg-paper", "bg-paper", "bg-orange", "bg-blue"].map((c, i) => (
          <span key={i} className={`flex aspect-square items-center justify-center ${c}`}><span className={`size-1/2 border-4 border-ink ${i % 2 ? "rounded-full" : "rotate-45"}`} /></span>
        ))}
      </div>
    );
  return (
    <div className="flex w-4/5 flex-col items-center gap-6">
      <div className="flex items-end gap-4">
        <span className="size-24 rounded-tl-full border-2 border-ink bg-blue" /><span className="size-24 rounded-full border-2 border-ink bg-orange" /><span className="size-24 border-2 border-ink bg-paper" />
      </div>
      <div className="flex h-10 w-full border-2 border-ink"><span className="flex-1 bg-blue" /><span className="flex-1 bg-orange" /><span className="flex-1 bg-paper" /><span className="flex-1 bg-ink" /></div>
    </div>
  );
}
