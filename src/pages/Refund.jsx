function Refund() {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs uppercase tracking-ultra text-white/40">policy</p>
        <h1 className="mt-4 font-display text-4xl uppercase tracking-[0.2em] md:text-5xl">
          Refund policy
        </h1>
        <p className="mt-4 text-sm text-white/70 md:text-lg">
          We offer a 7-day satisfaction window. If the GPU session does not meet the latency
          promise, we will credit your account instantly.
        </p>

        <div className="mt-10 space-y-4 rounded-3xl border border-white/10 bg-white/5 p-8 text-sm text-white/70">
          <p>• Refunds are available within 7 days of purchase.</p>
          <p>• Upgrades are prorated based on remaining time.</p>
          <p>• Abuse or policy violations are non-refundable.</p>
          <p>• Credits can be applied to any active GPU plan.</p>
        </div>
      </div>
    </div>
  );
}

export default Refund;
