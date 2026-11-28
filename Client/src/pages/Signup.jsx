
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  UserRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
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

    if (formData.password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    if (!formData.terms) {
      setMessage("Please accept the terms and conditions.");
      return;
    }

    setMessage("Signup form validated. Backend integration is pending.");
  };

  return (
    <div>
      <div className="mb-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
          Start your journey
        </span>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
          Create your account
        </h1>

        <p className="mt-2 text-[13px] leading-6 text-slate-500">
          Set up your account and start building your online store.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Full Name */}
        <div>
          <label className="mb-2 block text-xs font-semibold text-slate-700">
            Full name
          </label>

          <div className="flex h-11 items-center rounded-xl border border-slate-200 bg-slate-50/70 px-3 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
            <UserRound size={16} className="text-slate-400" />

            <input
              type="text"
              name="fullName"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="h-full w-full bg-transparent px-3 text-sm outline-none placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block text-xs font-semibold text-slate-700">
            Email address
          </label>

          <div className="flex h-11 items-center rounded-xl border border-slate-200 bg-slate-50/70 px-3 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
            <Mail size={16} className="text-slate-400" />

            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="h-full w-full bg-transparent px-3 text-sm outline-none placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="mb-2 block text-xs font-semibold text-slate-700">
            Password
          </label>

          <div className="flex h-11 items-center rounded-xl border border-slate-200 bg-slate-50/70 px-3 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
            <Lock size={16} className="text-slate-400" />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              required
              minLength={8}
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              className="h-full w-full bg-transparent px-3 text-sm outline-none placeholder:text-slate-400"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
              className="text-slate-400 hover:text-blue-600"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label className="mb-2 block text-xs font-semibold text-slate-700">
            Confirm password
          </label>

          <div className="flex h-11 items-center rounded-xl border border-slate-200 bg-slate-50/70 px-3 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
            <Lock size={16} className="text-slate-400" />

            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className="h-full w-full bg-transparent px-3 text-sm outline-none placeholder:text-slate-400"
            />

            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label="Toggle confirm password visibility"
              className="text-slate-400 hover:text-blue-600"
            >
              {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* Terms */}
        <label className="flex cursor-pointer items-start gap-2.5 pt-1">
          <input
            type="checkbox"
            name="terms"
            checked={formData.terms}
            onChange={handleChange}
            className="mt-0.5 h-4 w-4 rounded accent-blue-600"
          />

          <span className="text-[11px] leading-5 text-slate-500">
            I agree to the{" "}
            <Link to="/terms" className="font-semibold text-blue-600">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link to="/privacy-policy" className="font-semibold text-blue-600">
              Privacy Policy
            </Link>
            .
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
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1746F5] to-[#087CF0] text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-xl"
        >
          Create account
          <ArrowRight size={16} />
        </button>
      </form>

      <div className="mt-5 flex items-center justify-center gap-2 text-[10px] text-slate-400">
        <CheckCircle2 size={13} className="text-emerald-500" />
        Quick and simple account setup
      </div>

      <p className="mt-6 text-center text-xs text-slate-500">
        Already have an account?{" "}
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

export default Signup;
