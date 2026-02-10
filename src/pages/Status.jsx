const incidents = [
  {
    title: "Edge Node IN-5",
    detail: "GPU swap in progress · 12 min ETA",
    status: "Degraded",
  },
  {
    title: "Stream Fabric",
    detail: "Operating normally across all regions",
    status: "Operational",
  },
  {
    title: "Billing API",
    detail: "Planned maintenance · 02:00 IST",
    status: "Maintenance",
  },
];

function Status() {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs uppercase tracking-ultra text-white/40">status</p>
        <h1 className="mt-4 font-display text-5xl uppercase tracking-[0.2em] md:text-6xl">
          Live status grid
        </h1>
        <p className="mt-4 text-sm text-white/70 md:text-lg">
          Real-time uptime, incident response, and node health across the GPU fleet.
        </p>

        <div className="mt-10 space-y-4">
          {incidents.map((incident) => (
            <div
              key={incident.title}
              className="flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 md:flex-row"
            >
              <div>
                <p className="text-xs uppercase tracking-ultra text-white/40">{incident.status}</p>
                <h3 className="mt-3 text-lg text-white">{incident.title}</h3>
                <p className="mt-2 text-sm text-white/60">{incident.detail}</p>
              </div>
              <button className="self-start rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/70 hover:text-white">
                View report
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Status;
