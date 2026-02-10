import { NavLink, Outlet } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "GPU Plans", to: "/gpu-plans" },
  { label: "Compare", to: "/compare" },
  { label: "Status", to: "/status" },
  { label: "Blog", to: "/blog" },
  { label: "Billing", to: "/billing" },
];

const footerLinks = [
  { label: "Refund Policy", to: "/refund-policy" },
  { label: "Data Deletion", to: "/data-deletion" },
  { label: "Reseller", to: "/reseller" },
];

const linkClass = ({ isActive }) =>
  `text-xs uppercase tracking-[0.35em] transition ${
    isActive ? "text-glow" : "text-white/70 hover:text-white"
  }`;

function Layout() {
  return (
    <div className="min-h-screen bg-void text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(157,227,255,0.12),transparent_42%),radial-gradient(circle_at_90%_10%,rgba(255,255,255,0.08),transparent_40%)]" />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full border border-white/20 bg-white/10" />
            <div>
              <p className="text-xs uppercase tracking-ultra text-glow">aws</p>
              <p className="text-[10px] uppercase tracking-[0.4em] text-white/50">
                gpu cloud
              </p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <NavLink
              to="/gpu-plans"
              className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/80 transition hover:border-white/50 hover:text-white"
            >
              Deploy Now
            </NavLink>
          </div>
        </div>
      </header>

      <main className="relative">
        <Outlet />
      </main>

      <footer className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12 text-center">
          <p className="text-xs uppercase tracking-ultra text-white/50">aws</p>
          <p className="text-sm text-white/60">
            Instant GPU access, cinematic latency, and a control plane built for gamers.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
