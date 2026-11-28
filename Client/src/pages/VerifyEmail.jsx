
import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

function VerifyEmail() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(60);
  const [verified, setVerified] = useState(false);
  const [message, setMessage] = useState("");

  const inputRefs = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;

    const updatedOtp = [...otp];
    updatedOtp[index] = value.slice(-1);

    setOtp(updatedOtp);
    setMessage("");

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pasted) return;

    e.preventDefault();

    const updatedOtp = [...otp];

    pasted.split("").forEach((digit, index) => {
      updatedOtp[index] = digit;
    });

    setOtp(updatedOtp);
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (otp.some((digit) => digit === "")) {
      setMessage("Please enter all 6 digits.");
      return;
    }

    setVerified(true);
    setMessage("");
  };

  const handleResend = () => {
    setOtp(["", "", "", "", "", ""]);
    setTimer(60);
    setMessage("A new OTP request has been prepared.");
    inputRefs.current[0]?.focus();
  };

  if (verified) {
    return (
      <div className="py-5 text-center">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={34} />
        </div>

        <h1 className="mt-6 text-2xl font-extrabold text-slate-900">
          Email verified!
        </h1>

        <p className="mx-auto mt-3 max-w-xs text-[13px] leading-6 text-slate-500">
          Your verification screen is complete. Connect your backend
          to confirm the OTP before granting account access.
        </p>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1746F5] to-[#087CF0] text-sm font-bold text-white shadow-lg shadow-blue-500/20"
        >
          Go to homepage
          <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  return (
    <div>
      <Link
        to="/signup"
        className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-blue-600"
      >
        <ArrowLeft size={15} />
        Back to signup
      </Link>

      <div className="mb-8 text-center">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <Mail size={27} />
        </div>

        <span className="mt-6 inline-block text-[10px] font-bold uppercase tracking-widest text-blue-600">
          Email verification
        </span>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
          Check your email
        </h1>

        <p className="mx-auto mt-3 max-w-xs text-[13px] leading-6 text-slate-500">
          We've sent a 6-digit verification code to your email address.
          Enter the code below to continue.
        </p>
      </div>

      <form onSubmit={handleSubmit}>

        {/* OTP Inputs */}
        <div className="flex justify-center gap-2 sm:gap-3">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(element) => {
                inputRefs.current[index] = element;
              }}
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              className="h-12 w-10 rounded-xl border border-slate-200 bg-slate-50 text-center text-lg font-bold text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 sm:h-14 sm:w-12"
            />
          ))}
        </div>

        {message && (
          <p className="mt-4 text-center text-xs text-blue-600">
            {message}
          </p>
        )}

        <button
          type="submit"
          className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1746F5] to-[#087CF0] text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5"
        >
          Verify email
          <ArrowRight size={16} />
        </button>

      </form>

      {/* Resend OTP */}
      <div className="mt-6 text-center">

        {timer > 0 ? (
          <p className="text-xs text-slate-500">
            Didn't receive the code? Resend in{" "}
            <span className="font-bold text-blue-600">
              00:{String(timer).padStart(2, "0")}
            </span>
          </p>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            className="text-xs font-bold text-blue-600 hover:text-blue-700"
          >
            Resend verification code
          </button>
        )}

      </div>

      <div className="mt-7 flex items-center justify-center gap-2 text-[10px] text-slate-400">
        <ShieldCheck size={14} className="text-emerald-500" />
        Keep your verification code private.
      </div>
    </div>
  );
}

export default VerifyEmail;
