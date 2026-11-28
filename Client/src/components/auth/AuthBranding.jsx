
import {
  ShoppingBag,
  ArrowUpRight,
  Star,
  ShieldCheck,
  Truck,
} from "lucide-react";

function AuthBranding() {
  return (
    <section className="relative hidden min-h-screen overflow-hidden bg-gradient-to-br from-[#103DEB] via-[#1765F5] to-[#0789ED] p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">

      {/* Background Effects */}
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
      <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-cyan-300/20 blur-3xl" />

      {/* Logo */}
      <div className="relative z-10 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/15 backdrop-blur">
          <ShoppingBag size={23} />
        </div>

        <span className="text-2xl font-extrabold tracking-tight">
          ZyCart
        </span>
      </div>

      {/* Main Content */}
      <div className="relative z-10 my-12 max-w-xl">

        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-semibold tracking-wide backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
          YOUR BUSINESS, YOUR STORE
        </div>

        <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight xl:text-5xl">
          Everything your
          <br />
          business needs.
          <br />
          <span className="text-cyan-200">All in one place.</span>
        </h1>

        <p className="mt-6 max-w-md text-sm leading-7 text-blue-100">
          Build your online store, manage products, handle orders
          and grow your business with one powerful platform.
        </p>

        {/* Product Showcase */}
        <div className="relative mt-12 max-w-md rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-blue-100">
                Your store dashboard
              </p>
              <p className="mt-1 text-lg font-bold">Ready to grow?</p>
            </div>

            <div className="rounded-xl bg-white/15 p-3">
              <ShoppingBag size={22} />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">

            <div className="rounded-2xl bg-white p-3 text-slate-900">
              <div className="mb-3 flex h-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                👟
              </div>
              <p className="text-[10px] font-semibold">Fashion</p>
              <p className="mt-1 text-xs font-bold">Your Store</p>
            </div>

            <div className="rounded-2xl bg-white p-3 text-slate-900">
              <div className="mb-3 flex h-12 items-center justify-center rounded-xl bg-emerald-50 text-2xl">
                🧴
              </div>
              <p className="text-[10px] font-semibold">Beauty</p>
              <p className="mt-1 text-xs font-bold">Your Store</p>
            </div>

            <div className="rounded-2xl bg-white p-3 text-slate-900">
              <div className="mb-3 flex h-12 items-center justify-center rounded-xl bg-orange-50 text-2xl">
                🎧
              </div>
              <p className="text-[10px] font-semibold">Electronics</p>
              <p className="mt-1 text-xs font-bold">Your Store</p>
            </div>

          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl bg-white/10 px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-medium">
              <ShieldCheck size={16} className="text-cyan-200" />
              Simple. Secure. Powerful.
            </div>
            <ArrowUpRight size={16} />
          </div>
        </div>
      </div>

      {/* Bottom Trust Row */}
      <div className="relative z-10 flex flex-wrap items-center gap-6 border-t border-white/20 pt-6 text-[11px] font-medium text-blue-100">
        <span className="flex items-center gap-2">
          <ShieldCheck size={15} />
          Secure platform
        </span>

        <span className="flex items-center gap-2">
          <Truck size={15} />
          Business ready
        </span>

        <span className="flex items-center gap-2">
          <Star size={15} />
          Built to grow
        </span>
      </div>
    </section>
  );
}

export default AuthBranding;
