import { Link, NavLink } from "react-router-dom";

// just decoration, so it's kept in one list instead of three copies of the same div
const circles = [
  "-bottom-60 -left-40 size-[34rem]",
  "-right-40 top-28 size-[30rem]",
  "-bottom-48 -right-24 size-80",
];

export default function AuthLayout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-br from-teal-700 to-teal-900 text-slate-900">
      {circles.map((c) => (
        <span
          key={c}
          className={`pointer-events-none absolute rounded-full bg-white/5 ${c}`}
        />
      ))}

      <nav className="relative flex items-center justify-between border-b border-white/20 px-6 py-3 text-sm text-white">
        <Link to="/" className="rounded-full bg-white px-3 py-1.5">
          <img src="/logo.svg" alt="EventFlow" className="h-7" />
        </Link>
        {/* plain text for now, these pages don't exist yet */}
        <div className="hidden gap-10 md:flex">
          <span>Discover events</span>
          <span>Host an event</span>
          <span>How it works</span>
        </div>
        <div className="flex items-center gap-2 font-semibold">
          {/* the white box follows whichever page we're on */}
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

      {/* "relative" keeps the form above the circles */}
      <main className="relative mx-auto max-w-7xl p-6 lg:p-8">{children}</main>
    </div>
  );
}

export function Tabs() {
  const tab = ({ isActive }) =>
    `rounded-xl px-7 py-3 text-sm font-semibold ${isActive ? "bg-orange-600 text-white shadow-lg" : ""}`;

  return (
    <div className="mb-8 inline-flex rounded-2xl bg-white">
      <NavLink to="/signup" className={tab}>
        Sign up
      </NavLink>
      <NavLink to="/login" className={tab}>
        Log in
      </NavLink>
    </div>
  );
}
