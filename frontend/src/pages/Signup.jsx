import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout, { Tabs } from "../components/AuthLayout";
import { register } from "../api/auth";

const input =
  "mt-1 mb-5 w-full rounded-xl border border-slate-200 p-3 text-sm font-normal";

const roles = [
  { value: "participant", title: "Join events", text: "Participant account" },
  { value: "organizer", title: "Run events", text: "Organizer account" },
];

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    organizationName: "",
    role: "participant",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true); // stops double clicks sending two requests
    try {
      await register(form);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
      {/* max-w keeps the form narrow, mx-auto puts it in the middle */}
      <div className="mx-auto max-w-lg">
        <div className="text-center">
          <Tabs />
        </div>

        <form
          onSubmit={submit}
          className="rounded-3xl border border-slate-200 bg-white p-8 text-xs font-semibold shadow-xl"
        >
          <h1 className="mb-6 text-center font-serif text-3xl">
            Create your account
          </h1>
          {error && (
            <p className="mb-5 rounded-xl bg-orange-100 p-3 text-sm text-orange-700">
              {error}
            </p>
          )}

          <label>
            Full name
            <input
              className={input}
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={change}
              required
            />
          </label>
          <label>
            Email
            <input
              className={input}
              type="email"
              name="email"
              placeholder="name@example.com"
              value={form.email}
              onChange={change}
              required
            />
          </label>
          <label>
            Password
            <input
              className={input}
              type="password"
              name="password"
              minLength={8}
              placeholder="At least 8 characters"
              value={form.password}
              onChange={change}
              required
            />
          </label>

          <p className="mb-1">I want to</p>
          <div className="mb-5 grid grid-cols-2 gap-4">
            {roles.map((r) => (
              <label
                key={r.value}
                className="flex gap-3 rounded-2xl border border-slate-200 p-4 has-checked:border-orange-600"
              >
                <input
                  type="radio"
                  name="role"
                  value={r.value}
                  checked={form.role === r.value}
                  onChange={change}
                  className="mt-1 size-4 accent-orange-600"
                />
                <span>
                  <span className="block text-base">{r.title}</span>
                  <span className="font-normal text-slate-600">{r.text}</span>
                </span>
              </label>
            ))}
          </div>

          {/* participants don't need this, so we only show it to organizers */}
          {form.role === "organizer" && (
            <label>
              Organization name
              <input
                className={input}
                name="organizationName"
                placeholder="College, company or club"
                value={form.organizationName}
                onChange={change}
              />
            </label>
          )}

          <button
            disabled={loading}
            className="w-full rounded-2xl bg-orange-600 p-4 text-sm text-white shadow-lg disabled:opacity-50"
          >
            Create account as {form.role}
          </button>
          <p className="mt-6 text-center text-sm font-normal text-slate-600">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-slate-900">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
}
