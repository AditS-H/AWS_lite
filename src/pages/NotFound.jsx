import { NavLink } from "react-router-dom";

function NotFound() {
  return (
    <div className="px-6 py-24 text-center">
      <p className="text-xs uppercase tracking-ultra text-white/40">404</p>
      <h1 className="mt-4 font-display text-5xl uppercase tracking-[0.2em]">
        Signal lost
      </h1>
      <p className="mt-4 text-sm text-white/70">
        The page you are looking for has drifted beyond the GPU grid.
      </p>
      <NavLink
        to="/"
        className="mt-8 inline-flex rounded-full border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.35em] text-white/80 hover:text-white"
      >
        Return home
      </NavLink>
    </div>
  );
}

export default NotFound;
