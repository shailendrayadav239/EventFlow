import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { register } from "../api/auth";

const input =
  "mt-1 mb-5 w-full rounded-xl border border-slate-200 p-3 text-sm font-normal";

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
    setLoading(true); // stops double clicks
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
      <form
        onSubmit={submit}
        className="rounded-3xl bg-white p-8 text-xs font-semibold shadow-xl"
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

        <div className="mb-5 grid grid-cols-2 gap-4 text-sm">
          {[
            ["participant", "Join events"],
            ["organizer", "Run events"],
          ].map(([value, title]) => (
            <label
              key={value}
              className="flex gap-3 rounded-2xl border border-slate-200 p-4 has-checked:border-orange-600"
            >
              <input
                type="radio"
                name="role"
                value={value}
                checked={form.role === value}
                onChange={change}
                className="accent-orange-600"
              />
              {title}
            </label>
          ))}
        </div>

        {form.role === "organizer" && (
          <label>
            Organization name
            <input
              className={input}
              name="organizationName"
              value={form.organizationName}
              onChange={change}
            />
          </label>
        )}

        <button
          disabled={loading}
          className="w-full rounded-2xl bg-orange-600 p-4 text-sm text-white disabled:opacity-50"
        >
          Create account as {form.role}
        </button>
        <p className="mt-6 text-center text-sm font-normal">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold">
            Log in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
