import { NavLink } from "react-router-dom";

const plans = [
  {
    name: "Pulse",
    price: "₹299/mo",
    detail: "RTX 3060 · 8 vCPU · 16GB",
    bullets: ["1080p ultra", "Instant launch", "Smart cooling"],
  },
  {
    name: "Surge",
    price: "₹699/mo",
    detail: "RTX 4070 · 12 vCPU · 32GB",
    bullets: ["1440p esports", "Priority routing", "Advanced stream"],
  },
  {
    name: "Apex",
    price: "₹1299/mo",
    detail: "RTX 4090 · 16 vCPU · 64GB",
    bullets: ["4K max", "Dedicated GPU", "Pro creators"],
  },
];

function Plans() {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-ultra text-white/40">gpu plans</p>
        <h1 className="mt-4 font-display text-5xl uppercase tracking-[0.2em] md:text-6xl">
          Choose your stack
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-white/70 md:text-lg">
          Three cinematic tiers tuned for every playstyle. Each GPU is streamed with encrypted
          channels, anti-DDoS shielding, and instant node migration.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="rounded-3xl border border-white/10 bg-white/5 p-8"
            >
              <p className="text-xs uppercase tracking-ultra text-white/40">{plan.name}</p>
              <p className="mt-4 font-display text-3xl uppercase tracking-[0.2em]">
                {plan.price}
              </p>
              <p className="mt-2 text-sm text-white/70">{plan.detail}</p>
              <div className="mt-6 space-y-2 text-sm text-white/70">
                {plan.bullets.map((item) => (
                  <p key={item}>• {item}</p>
                ))}
              </div>
              <NavLink
                to="/billing"
                className="mt-6 inline-flex rounded-full border border-white/20 px-5 py-2 text-xs uppercase tracking-[0.35em] text-white/80 hover:text-white"
              >
                Launch
              </NavLink>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Plans;
