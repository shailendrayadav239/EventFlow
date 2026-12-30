import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import GoogleButton from "../components/GoogleButton";
import { login } from "../api/auth";

const input =
  "mt-1 mb-4 w-full rounded-xl border border-slate-200 px-4 py-3 text-base font-normal";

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
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      const { data } = await login(form);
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
    <AuthLayout image="/images/login.jpg" imageClass="object-[88%_center]">
      <form onSubmit={submit} className="text-sm font-semibold">
        <h1 className="mb-5 font-serif text-3xl">Welcome back</h1>
        {error && (
          <p className="mb-4 rounded-xl bg-orange-100 p-3 text-orange-700">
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

        <div className="mb-4 flex items-center justify-between">
          <label className="flex items-center gap-2 font-normal">
            <input
              type="checkbox"
              name="remember"
              checked={form.remember}
              onChange={change}
              className="size-4 accent-orange-600"
            />
            Keep me logged in
          </label>
          <Link to="/forgot-password" className="text-teal-700">
            Forgot password?
          </Link>
        </div>

        <button className="w-full rounded-xl bg-orange-600 p-3 text-base text-white shadow-lg hover:bg-orange-700">
          Log in
        </button>
        <GoogleButton remember={form.remember} onError={setError} />
        <p className="mt-4 text-center font-normal">
          New to EventFlow?{" "}
          <Link to="/signup" className="font-semibold text-teal-700">
            Create an account
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
