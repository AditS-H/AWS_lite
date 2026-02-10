function Billing() {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs uppercase tracking-ultra text-white/40">billing</p>
        <h1 className="mt-4 font-display text-5xl uppercase tracking-[0.2em] md:text-6xl">
          Client portal
        </h1>
        <p className="mt-4 text-sm text-white/70 md:text-lg">
          Launch, pause, and manage your GPU fleet. Sign in to access your control plane.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-xs uppercase tracking-ultra text-white/40">Sign in</p>
            <div className="mt-4 space-y-4">
              <input
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white/80 outline-none focus:border-white/40"
                placeholder="Email"
              />
              <input
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white/80 outline-none focus:border-white/40"
                placeholder="Password"
                type="password"
              />
              <button className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-3 text-xs uppercase tracking-[0.35em] text-white">
                Access GPU
              </button>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-black/40 to-black p-8">
            <p className="text-xs uppercase tracking-ultra text-white/40">Launch new</p>
            <h3 className="mt-4 text-2xl text-white">Deploy a fresh GPU node</h3>
            <p className="mt-3 text-sm text-white/70">
              Choose region, GPU class, and stream codec, then deploy in seconds.
            </p>
            <button className="mt-6 rounded-full border border-white/20 px-5 py-2 text-xs uppercase tracking-[0.35em] text-white/80 hover:text-white">
              Launch wizard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Billing;
