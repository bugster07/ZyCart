
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <Link
        to="/login"
        className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-blue-600"
      >
        <ArrowLeft size={15} />
        Back to login
      </Link>

      <div className="mb-7">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <Mail size={25} />
        </div>

        <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
          Account recovery
        </span>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
          Forgot password?
        </h1>

        <p className="mt-3 text-[13px] leading-6 text-slate-500">
          Don't worry! Enter the email address associated with your
          account and we'll help you reset your password.
        </p>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-700">
              Email address
            </label>

            <div className="flex h-12 items-center rounded-xl border border-slate-200 bg-slate-50/70 px-3 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
              <Mail size={17} className="text-slate-400" />

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-full w-full bg-transparent px-3 text-sm outline-none placeholder:text-slate-400"
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1746F5] to-[#087CF0] text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Send reset instructions
            <ArrowRight size={16} />
          </button>

        </form>
      ) : (
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">

          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 size={22} />
          </div>

          <h3 className="mt-4 text-base font-bold text-slate-900">
            Check your inbox
          </h3>

          <p className="mt-2 text-xs leading-6 text-slate-600">
            If an account exists for <strong>{email}</strong>, you'll
            receive instructions to reset your password.
          </p>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 text-xs font-bold text-blue-600 hover:text-blue-700"
          >
            Try another email
          </button>

        </div>
      )}

      <div className="mt-7 flex items-center justify-center gap-2 text-[10px] text-slate-400">
        <ShieldCheck size={14} className="text-emerald-500" />
        Your account security matters to us.
      </div>

      <p className="mt-7 text-center text-xs text-slate-500">
        Remember your password?{" "}
        <Link
          to="/login"
          className="font-bold text-blue-600 hover:text-blue-700"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

export default ForgotPassword;
