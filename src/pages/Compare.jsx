const rows = [
  { label: "Latency", aws: "5ms edge", others: "25-40ms" },
  { label: "GPU Quality", aws: "RTX 30/40", others: "Mixed" },
  { label: "Instant Boot", aws: "8 sec", others: "60+ sec" },
  { label: "Anti-DDoS", aws: "Included", others: "Add-on" },
  { label: "Region Swap", aws: "Live", others: "Downtime" },
];

function Compare() {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs uppercase tracking-ultra text-white/40">comparison</p>
        <h1 className="mt-4 font-display text-5xl uppercase tracking-[0.2em] md:text-6xl">
          aws vs the grid
        </h1>
        <p className="mt-4 text-sm text-white/70 md:text-lg">
          See why creators and gamers switch to a GPU stack tuned for Indian latency and
          cinematic streaming.
        </p>

        <div className="mt-10 overflow-hidden rounded-3xl border border-white/10">
          <div className="grid grid-cols-3 gap-0 bg-white/5 p-4 text-xs uppercase tracking-ultra text-white/50">
            <p>Metric</p>
            <p>AWS</p>
            <p>Other hosts</p>
          </div>
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-3 gap-0 border-t border-white/10 px-4 py-5 text-sm"
            >
              <p className="text-white/70">{row.label}</p>
              <p className="text-white">{row.aws}</p>
              <p className="text-white/40">{row.others}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Compare;
