function Reseller() {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs uppercase tracking-ultra text-white/40">reseller</p>
        <h1 className="mt-4 font-display text-5xl uppercase tracking-[0.2em] md:text-6xl">
          Reseller GPU cloud
        </h1>
        <p className="mt-4 text-sm text-white/70 md:text-lg">
          Build your own GPU rental brand on top of the AWS fabric. White-label control
          panels, multi-tenant billing, and custom node pools.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-xs uppercase tracking-ultra text-white/40">Included</p>
            <h3 className="mt-4 text-2xl text-white">Partner kit</h3>
            <p className="mt-3 text-sm text-white/70">
              Access to regional GPU clusters, branded portals, and dedicated onboarding.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-black/40 to-black p-8">
            <p className="text-xs uppercase tracking-ultra text-white/40">Pricing</p>
            <h3 className="mt-4 text-2xl text-white">From ₹9,999/mo</h3>
            <p className="mt-3 text-sm text-white/70">
              Unlimited tenants, multi-region support, and priority GPU allocation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reseller;
