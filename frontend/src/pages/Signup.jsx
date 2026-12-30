import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import GoogleButton from "../components/GoogleButton";
import { register } from "../api/auth";

const input =
  "mt-1 mb-3 w-full rounded-xl border border-slate-200 px-4 py-2 text-sm font-normal";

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
    setLoading(true);
    try {
      await register(form);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  }

  return (
    <AuthLayout image="/images/signup.jpg" imageClass="object-[86%_center]">
      <form onSubmit={submit} className="text-sm font-semibold">
        <h1 className="mb-4 font-serif text-3xl">Create your account</h1>
        {error && (
          <p className="mb-3 rounded-xl bg-orange-100 p-2 text-orange-700">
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

        <div className="mb-3 grid grid-cols-2 gap-3">
          {[
            ["participant", "Join events"],
            ["organizer", "Run events"],
          ].map(([value, title]) => (
            <label
              key={value}
              className="flex cursor-pointer gap-2 rounded-xl border border-slate-200 p-3 has-checked:border-orange-600 has-checked:bg-orange-50"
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
              placeholder="College, company or club"
              value={form.organizationName}
              onChange={change}
            />
          </label>
        )}

        <button
          disabled={loading}
          className="w-full rounded-xl bg-orange-600 p-3 text-base text-white shadow-lg hover:bg-orange-700 disabled:opacity-50"
        >
          Create account as {form.role}
        </button>
        <GoogleButton
          role={form.role}
          organizationName={form.organizationName}
          onError={setError}
        />
        <p className="mt-3 text-center font-normal">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-teal-700">
            Log in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
