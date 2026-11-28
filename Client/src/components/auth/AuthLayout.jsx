
import { Outlet, Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import AuthBranding from "./AuthBranding";

function AuthLayout() {
  return (
    <main className="min-h-screen bg-[#F7F9FF] lg:grid lg:grid-cols-[1.05fr_0.95fr]">

      <AuthBranding />

      <section className="flex min-h-screen flex-col items-center justify-center px-5 py-10 sm:px-10 lg:px-12">

        {/* Mobile Logo */}
        <Link
          to="/"
          className="mb-9 flex items-center gap-2.5 lg:hidden"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#1746F5] to-[#087CF0] text-white shadow-md">
            <ShoppingBag size={21} />
          </div>

          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            Zy<span className="text-blue-600">Cart</span>
          </span>
        </Link>

        <div className="w-full max-w-[420px] rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_15px_60px_rgba(30,64,175,0.07)] sm:p-9">

          <Outlet />

        </div>

        <p className="mt-7 text-center text-[11px] text-slate-400">
          © {new Date().getFullYear()} ZyCart. All rights reserved.
        </p>

      </section>
    </main>
  );
}

export default AuthLayout;
