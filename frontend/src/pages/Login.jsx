import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout, { Tabs } from "../components/AuthLayout";
import { login } from "../api/auth";

const input =
  "mt-1 mb-5 w-full rounded-xl border border-slate-200 p-3 text-sm font-normal";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const change = (e) => {
    const { name, type, value, checked } = e.target;
    // checkboxes keep their answer in "checked", not "value"
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      const { data } = await login(form);
      // sessionStorage forgets on closing the tab, localStorage remembers
      localStorage.clear();
      sessionStorage.clear();
      const store = form.remember ? localStorage : sessionStorage;
      store.setItem("token", data.token);
      store.setItem("user", JSON.stringify(data.user));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  }

  return (
    <AuthLayout>
      <div className="mx-auto max-w-lg">
        <div className="text-center">
          <Tabs />
        </div>

        <form
          onSubmit={submit}
          className="rounded-3xl border border-slate-200 bg-white p-8 text-xs font-semibold shadow-xl"
        >
          <h1 className="mb-6 text-center font-serif text-3xl">Welcome back</h1>
          {error && (
            <p className="mb-5 rounded-xl bg-orange-100 p-3 text-sm font-normal text-orange-700">
              {error}
            </p>
          )}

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
              placeholder="Your password"
              value={form.password}
              onChange={change}
              required
            />
          </label>
          <label className="mb-6 flex items-center gap-3 text-sm font-normal">
            <input
              type="checkbox"
              name="remember"
              className="size-5 accent-orange-600"
              checked={form.remember}
              onChange={change}
            />
            Keep me logged in
          </label>

          <button className="w-full rounded-2xl bg-orange-600 p-4 text-sm text-white shadow-lg">
            Log in
          </button>
          <p className="mt-6 text-center text-sm font-normal text-slate-600">
            New to EventFlow?{" "}
            <Link to="/signup" className="font-semibold text-slate-900">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
}
