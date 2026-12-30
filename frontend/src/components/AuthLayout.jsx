import { Link, NavLink } from "react-router-dom";

export default function AuthLayout({ children, image, imageClass = "" }) {
  return (
    // h-dvh is exactly one screen tall, so the page itself can't scroll
    <div className="relative flex h-dvh flex-col overflow-hidden bg-linear-to-br from-teal-700 to-teal-900 text-slate-900">
      <span className="pointer-events-none absolute -bottom-60 -left-40 size-[34rem] rounded-full bg-white/5" />
      <span className="pointer-events-none absolute -right-40 top-28 size-[30rem] rounded-full bg-white/5" />

      <nav className="relative flex items-center justify-between border-b border-white/20 px-8 py-2 text-sm text-white">
        <Link to="/" className="rounded-full bg-white px-4 py-1.5">
          <img src="/logo.svg" alt="EventFlow" className="h-7" />
        </Link>
        <div className="flex gap-2 font-semibold">
          {[
            ["/login", "Log in"],
            ["/signup", "Sign up"],
          ].map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `rounded-xl px-5 py-2 ${isActive ? "bg-white text-teal-700" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </nav>

      <main className="relative flex min-h-0 flex-1 items-center justify-center p-4">
        {image ? (
          <div className="grid h-full max-h-[680px] w-full max-w-6xl grid-rows-[minmax(0,1fr)] overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2">
            <div className="relative hidden lg:block">
              <img
                src={image}
                alt=""
                className={`absolute inset-0 size-full object-cover ${imageClass}`}
              />
            </div>
            {/* only very small screens will scroll, and only inside this half */}
            <div className="flex min-h-0 flex-col overflow-y-auto px-6 py-4 sm:px-12">
              <div className="my-auto">{children}</div>
            </div>
          </div>
        ) : (
          <div className="max-h-full w-full max-w-lg overflow-y-auto">
            {children}
          </div>
        )}
      </main>
    </div>
  );
}
