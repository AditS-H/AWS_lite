function DataDeletion() {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs uppercase tracking-ultra text-white/40">policy</p>
        <h1 className="mt-4 font-display text-4xl uppercase tracking-[0.2em] md:text-5xl">
          Data deletion
        </h1>
        <p className="mt-4 text-sm text-white/70 md:text-lg">
          Request removal of your account data, GPU sessions, and billing metadata. We
          respond within 72 hours.
        </p>

        <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8">
          <div className="grid gap-4 md:grid-cols-2">
            <input
              className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white/80 outline-none focus:border-white/40"
              placeholder="Full name"
            />
            <input
              className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white/80 outline-none focus:border-white/40"
              placeholder="Email"
            />
          </div>
          <textarea
            className="mt-4 h-32 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white/80 outline-none focus:border-white/40"
            placeholder="Tell us which data to remove"
          />
          <button className="mt-6 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xs uppercase tracking-[0.35em] text-white">
            Submit request
          </button>
        </div>
      </div>
    </div>
  );
}

export default DataDeletion;
