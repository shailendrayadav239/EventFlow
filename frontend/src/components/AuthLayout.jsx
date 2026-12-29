import { Link, NavLink } from "react-router-dom";

export default function AuthLayout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-br from-teal-700 to-teal-900 text-slate-900">
      {/* circles are only decoration */}
      <span className="pointer-events-none absolute -bottom-60 -left-40 size-[34rem] rounded-full bg-white/5" />
      <span className="pointer-events-none absolute -right-40 top-28 size-[30rem] rounded-full bg-white/5" />

      <nav className="relative flex items-center justify-between border-b border-white/20 px-6 py-3 text-sm text-white">
        <Link to="/" className="rounded-full bg-white px-3 py-1.5">
          <img src="/logo.svg" alt="EventFlow" className="h-7" />
        </Link>
        <div className="flex gap-2 font-semibold">
          {/* the white box follows the page we're on */}
          {[
            ["/login", "Log in"],
            ["/signup", "Sign up"],
          ].map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `rounded-xl px-6 py-2.5 ${isActive ? "bg-white text-teal-700" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </nav>

      <main className="relative mx-auto max-w-lg p-6">{children}</main>
    </div>
  );
}
