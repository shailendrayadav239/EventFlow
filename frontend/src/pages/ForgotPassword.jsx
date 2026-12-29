import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { forgotPassword, verifyCode, resetPassword } from "../api/auth";

// one entry per screen, so we don't write three nearly identical forms
const steps = {
  email: {
    title: "Forgot password",
    button: "Send code",
    props: { type: "email", placeholder: "name@example.com" },
  },
  code: {
    title: "Enter the code",
    button: "Verify code",
    props: { inputMode: "numeric", maxLength: 6, placeholder: "6-digit code" },
  },
  password: {
    title: "New password",
    button: "Change password",
    props: {
      type: "password",
      minLength: 8,
      placeholder: "At least 8 characters",
    },
  },
};

export default function ForgotPassword() {
  const [step, setStep] = useState("email");
  const [form, setForm] = useState({ email: "", code: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { title, button, props } = steps[step];

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (step === "email") {
        await forgotPassword(form);
        setStep("code");
      } else if (step === "code") {
        await verifyCode(form);
        setStep("password");
      } else {
        await resetPassword(form);
        navigate("/login");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
    setLoading(false);
  }

  return (
    <AuthLayout>
      <form onSubmit={submit} className="rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="mb-6 text-center font-serif text-3xl">{title}</h1>
        {step === "code" && (
          <p className="mb-4 text-center text-sm">
            If {form.email} is registered, a code was sent to it.
          </p>
        )}
        {error && (
          <p className="mb-4 rounded-xl bg-orange-100 p-3 text-sm text-orange-700">
            {error}
          </p>
        )}
        {/* the key gives each step a fresh input box */}
        <input
          key={step}
          {...props}
          className="mb-4 w-full rounded-xl border border-slate-200 p-3 text-sm"
          value={form[step]}
          onChange={(e) => setForm({ ...form, [step]: e.target.value })}
          required
        />
        <button
          disabled={loading}
          className="w-full rounded-2xl bg-orange-600 p-4 text-sm font-semibold text-white disabled:opacity-50"
        >
          {button}
        </button>
        <Link to="/login" className="mt-4 block text-center text-sm">
          Back to log in
        </Link>
      </form>
    </AuthLayout>
  );
}
