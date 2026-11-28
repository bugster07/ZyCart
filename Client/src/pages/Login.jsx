
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: true,
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("Login UI validated. Connect your backend to authenticate.");
  };

  return (
    <div>
      <div className="mb-7">
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
          Welcome back
        </span>

        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900">
          Sign in to your account
        </h1>

        <p className="mt-2 text-[13px] leading-6 text-slate-500">
          Manage your store and keep your business moving.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Email */}
        <div>
          <label className="mb-2 block text-xs font-semibold text-slate-700">
            Email address
          </label>

          <div className="flex h-12 items-center rounded-xl border border-slate-200 bg-slate-50/70 px-3 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
            <Mail size={17} className="text-slate-400" />

            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="h-full w-full bg-transparent px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-700">
              Password
            </label>

            <Link
              to="/forgot-password"
              className="text-[11px] font-semibold text-blue-600 hover:text-blue-700"
            >
              Forgot password?
            </Link>
          </div>

          <div className="flex h-12 items-center rounded-xl border border-slate-200 bg-slate-50/70 px-3 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
            <Lock size={17} className="text-slate-400" />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              required
              minLength={8}
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="h-full w-full bg-transparent px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-slate-400 transition hover:text-blue-600"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        {/* Remember Me */}
        <label className="flex cursor-pointer items-center gap-2.5">
          <input
            type="checkbox"
            name="remember"
            checked={formData.remember}
            onChange={handleChange}
            className="h-4 w-4 rounded accent-blue-600"
          />

          <span className="text-xs text-slate-500">
            Remember me
          </span>
        </label>

        {message && (
          <p className="rounded-xl bg-blue-50 p-3 text-xs leading-5 text-blue-700">
            {message}
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1746F5] to-[#087CF0] text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/25"
        >
          Sign in
          <ArrowRight size={17} />
        </button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-100" />
        <span className="text-[10px] font-medium text-slate-400">
          SECURE ACCOUNT ACCESS
        </span>
        <div className="h-px flex-1 bg-slate-100" />
      </div>

      <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
        <ShieldCheck size={14} className="text-emerald-500" />
        Your account information stays protected.
      </div>

      <p className="mt-7 text-center text-xs text-slate-500">
        Don't have an account?{" "}
        <Link
          to="/signup"
          className="font-bold text-blue-600 hover:text-blue-700"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}

export default Login;
