import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";

const FRAME_COUNT = 240;
const FRAME_PREFIX = "/frames-new/ezgif-frame-";

const framePath = (index) => {
  const padded = String(index).padStart(3, "0");
  return `${FRAME_PREFIX}${padded}.jpg`;
};

function Home() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const imagesRef = useRef([]);
  const renderRef = useRef(() => {});
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const [ready, setReady] = useState(false);
  const [loadErrors, setLoadErrors] = useState(0);
  const [textOpacity, setTextOpacity] = useState(1);

  useEffect(() => {
    const images = new Array(FRAME_COUNT);
    imagesRef.current = images;
    let firstLoaded = false;

    for (let i = 1; i <= FRAME_COUNT; i += 1) {
      const img = new Image();
      img.src = framePath(i);
      img.onload = () => {
        if (!firstLoaded) {
          firstLoaded = true;
          setReady(true);
          requestAnimationFrame(() => renderRef.current(0));
        }
      };
      img.onerror = () => {
        setLoadErrors((prev) => prev + 1);
      };
      images[i - 1] = img;
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return undefined;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    let rafId = 0;
    let lastIndex = -1;

    const resizeCanvas = () => {
      const scale = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * scale;
      canvas.height = window.innerHeight * scale;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      if (ready) {
        renderFrame(0);
      }
    };

    const drawCover = (img) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      if (!iw || !ih) return;

      ctx.clearRect(0, 0, cw, ch);
      const scale = Math.max(cw / iw, ch / ih);
      const x = (cw - iw * scale) / 2;
      const y = (ch - ih * scale) / 2;

      ctx.filter = "blur(0.3px)";
      ctx.drawImage(img, x, y, iw * scale, ih * scale);
      ctx.filter = "none";
    };

    const renderFrame = (index) => {
      const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, index));
      const img = imagesRef.current[clamped];
      if (img && img.complete) {
        drawCover(img);
      }
    };
    renderRef.current = renderFrame;

    const handleScroll = () => {
      if (!ready) return;

      const start = container.offsetTop;
      const end = start + container.offsetHeight - window.innerHeight;
      const scrollTop = window.scrollY;
      const progress = Math.min(1, Math.max(0, (scrollTop - start) / (end - start)));
      targetProgressRef.current = progress;

      const fadeEnd = 0.35;
      const opacity = Math.max(0, 1 - progress / fadeEnd);
      setTextOpacity(opacity);
    };

    const animate = () => {
      if (!ready) {
        rafId = requestAnimationFrame(animate);
        return;
      }

      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const next = current + (target - current) * 0.08;
      currentProgressRef.current = Math.abs(target - next) < 0.0005 ? target : next;

      const frameIndex = Math.floor(currentProgressRef.current * (FRAME_COUNT - 1));

      if (frameIndex !== lastIndex) {
        lastIndex = frameIndex;
        renderFrame(frameIndex);
      }

      rafId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [ready]);

  const scrollHeight = `${FRAME_COUNT * 3}vh`;

  return (
    <div>
      <section className="relative overflow-hidden px-6">
        <div className="mx-auto flex min-h-[85vh] max-w-6xl flex-col items-start justify-center gap-8 py-20">
          <p className="text-xs uppercase tracking-ultra text-glow/80">
            aws gpu cloud
          </p>
          <h1 className="font-display text-6xl uppercase tracking-[0.2em] text-white md:text-8xl">
            Rent GPUs.
            <span className="block text-white/40">Game without limits.</span>
          </h1>
          <p className="max-w-2xl text-sm text-white/70 md:text-lg">
            A cinematic GPU streaming platform engineered for esports-grade latency, instant
            provisioning, and neon clarity. Plug in, press play, and let the hardware melt
            away.
          </p>
          <div className="flex flex-wrap gap-4">
            <NavLink
              to="/gpu-plans"
              className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xs uppercase tracking-[0.35em] text-white transition hover:border-white/60"
            >
              Browse Plans
            </NavLink>
            <NavLink
              to="/compare"
              className="rounded-full border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.35em] text-white/70 transition hover:text-white"
            >
              Compare Hosts
            </NavLink>
          </div>
          <div className="grid w-full gap-4 pt-8 md:grid-cols-3">
            {[
              "5ms edge latency",
              "Instant GPU spin-up",
              "Anti-DDoS shield",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-6 text-sm text-white/70"
              >
                <p className="text-xs uppercase tracking-ultra text-white/40">feature</p>
                <p className="mt-2 text-lg text-white">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={containerRef} className="relative" style={{ height: scrollHeight }}>
        <div className="sticky top-0 h-screen overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-void to-black" />

          <div className="absolute left-1/2 top-10 z-10 w-full max-w-3xl -translate-x-1/2 px-6 text-center transition-opacity duration-200" style={{ opacity: textOpacity }}>
            <p className="text-xs uppercase tracking-ultra text-white/40">live render</p>
            <h2 className="mt-3 font-display text-3xl uppercase tracking-[0.2em] text-white md:text-4xl">
              Stream the GPU
            </h2>
            <p className="mt-3 text-sm text-white/60 md:text-base">
              The sequence sits under a holographic control layer so the scene never feels
              empty.
            </p>
          </div>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="font-display text-6xl uppercase tracking-[0.3em] text-white/10 mix-blend-screen md:text-8xl">
                AWS
              </p>
              <p className="mt-4 text-xs uppercase tracking-ultra text-white/30">
                GPU + Frame Sequence
              </p>
            </div>
          </div>

          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

          {!ready && (
            <div className="absolute inset-0 flex items-center justify-center text-xs uppercase tracking-ultra text-white/50">
              Loading frames
            </div>
          )}

          {loadErrors > 0 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-[10px] uppercase tracking-ultra text-white/60">
              Frame load issues ({loadErrors})
            </div>
          )}

          <div className="relative z-10 flex h-full items-end justify-center pb-16">
            <div className="grid w-full max-w-4xl gap-6 px-6 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 text-center backdrop-blur">
                <p className="font-display text-3xl text-glow">5ms</p>
                <p className="mt-2 text-xs uppercase tracking-ultra text-white/60">Latency</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 text-center backdrop-blur">
                <p className="font-display text-3xl text-glow">8s</p>
                <p className="mt-2 text-xs uppercase tracking-ultra text-white/60">GPU Spin-up</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 text-center backdrop-blur">
                <p className="font-display text-3xl text-glow">99.98%</p>
                <p className="mt-2 text-xs uppercase tracking-ultra text-white/60">Uptime</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10">
            <p className="text-xs uppercase tracking-ultra text-white/40">Performance</p>
            <h3 className="mt-4 font-display text-4xl uppercase tracking-[0.2em]">
              Tiered GPU
              <span className="block text-white/40">holography</span>
            </h3>
            <p className="mt-4 text-sm text-white/70">
              Choose from pulse, surge, or apex tiers. Each stream is isolated, monitored,
              and optimized for single-player, co-op, or arena domination.
            </p>
            <div className="mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-white/70">
              RTX-ready · 240hz sync
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-black/40 to-black p-10">
            <p className="text-xs uppercase tracking-ultra text-white/40">Control</p>
            <h3 className="mt-4 font-display text-4xl uppercase tracking-[0.2em]">
              Live cluster
              <span className="block text-white/40">orchestration</span>
            </h3>
            <p className="mt-4 text-sm text-white/70">
              See your GPU node in real time, mod your stack, and swap regions in under ten
              seconds. The platform stays live while you move.
            </p>
            <div className="mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-white/70">
              Multi-region · Edge boosted
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-ultra text-white/40">Signal</p>
              <h3 className="mt-4 font-display text-4xl uppercase tracking-[0.2em]">
                Measured
                <span className="block text-white/40">in real time</span>
              </h3>
            </div>
            <div className="rounded-full border border-white/20 px-5 py-2 text-xs uppercase tracking-[0.35em] text-white/70">
              Uptime 99.98%
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                label: "Avg. latency",
                value: "5.2ms",
                detail: "India edge to GPU",
              },
              {
                label: "Spin-up",
                value: "8s",
                detail: "GPU ready to stream",
              },
              {
                label: "Jitter",
                value: "0.3ms",
                detail: "Stable session routing",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-white/10 bg-white/5 p-8"
              >
                <p className="text-xs uppercase tracking-ultra text-white/40">{stat.label}</p>
                <p className="mt-4 font-display text-3xl uppercase tracking-[0.2em]">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-white/70">{stat.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-black/40 to-black p-8">
              <p className="text-xs uppercase tracking-ultra text-white/40">Creator mode</p>
              <h3 className="mt-4 text-2xl text-white">Record, stream, and render</h3>
              <p className="mt-3 text-sm text-white/70">
                Built-in OBS profiles, creator codecs, and instant storage mounts for
                session capture.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <p className="text-xs uppercase tracking-ultra text-white/40">FAQ</p>
              <div className="mt-4 space-y-4 text-sm text-white/70">
                <p>• Do I keep my saves? Yes, snapshots every session.</p>
                <p>• Can I swap GPUs mid-session? Instant upgrades supported.</p>
                <p>• What about payment? UPI, cards, and wallet.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-ultra text-white/40">Plans</p>
              <h3 className="mt-4 font-display text-4xl uppercase tracking-[0.2em]">
                Choose your
                <span className="block text-white/40">GPU rhythm</span>
              </h3>
            </div>
            <NavLink
              to="/gpu-plans"
              className="rounded-full border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.35em] text-white/80 hover:text-white"
            >
              View all plans
            </NavLink>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Pulse",
                price: "₹299/mo",
                detail: "RTX 3060 · 8 vCPU · 16GB",
              },
              {
                name: "Surge",
                price: "₹699/mo",
                detail: "RTX 4070 · 12 vCPU · 32GB",
              },
              {
                name: "Apex",
                price: "₹1299/mo",
                detail: "RTX 4090 · 16 vCPU · 64GB",
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className="rounded-3xl border border-white/10 bg-white/5 p-8"
              >
                <p className="text-xs uppercase tracking-ultra text-white/40">{plan.name}</p>
                <p className="mt-4 font-display text-3xl uppercase tracking-[0.2em]">
                  {plan.price}
                </p>
                <p className="mt-2 text-sm text-white/70">{plan.detail}</p>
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
      </section>
    </div>
  );
}

export default Home;
