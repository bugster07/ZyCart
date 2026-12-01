import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Heart,
  Search,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
  TrendingUp,
  Zap,
} from "lucide-react";

const photo = (id, w = 500) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

const bannerImage = photo("photo-1572635196237-14b3f281503f", 800);

const products = [
  {
    name: "Running Sneakers",
    price: "₹2,499",
    rating: "4.7",
    image: photo("photo-1542291026-7eec264c27ff"),
    tint: "bg-rose-50",
  },
  {
    name: "Wireless Headphones",
    price: "₹1,899",
    rating: "4.8",
    image: photo("photo-1505740420928-5e560c06d30e"),
    tint: "bg-sky-50",
  },
  {
    name: "Smart Watch",
    price: "₹3,299",
    rating: "4.9",
    image: photo("photo-1523275335684-37898b6baf30"),
    tint: "bg-slate-100",
  },
];

const trust = [
  { icon: ShieldCheck, label: "Secure platform" },
  { icon: Zap, label: "Easy setup" },
  { icon: TrendingUp, label: "Built to grow" },
];

const display = "font-[family-name:Frances,Georgia,serif]";

/* Image with a clean fallback if the URL fails */
function Photo({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-linear-to-br from-[#E3EDFF] to-[#CFF3FF] ${className}`}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-br from-white via-[#F8FAFF] to-[#EAF4FF] px-5 pt-8 pb-10 sm:px-8 lg:pt-10 lg:pb-12">
      {/* Background glows */}
      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-80 w-80 rounded-full bg-blue-200/30 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 top-10 -z-10 h-96 w-96 rounded-full bg-cyan-200/25 blur-[110px]" />

      <div className="mx-auto grid max-w-[1320px] items-center gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        {/* ---------------- LEFT ---------------- */}
        <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-1.5 shadow-sm shadow-blue-100/60">
            <Zap size={14} className="fill-[#087CF0] text-[#087CF0]" />
            <span className="text-xs font-semibold text-[#1746F5]">
              Your business. Your online store.
            </span>
          </div>

          {/* Heading: 3 lines, always */}
          <h1
            className={`${display} mt-6 text-[32px] leading-[1.25] font-semibold tracking-tight text-[#0F172A] sm:text-[36px] lg:text-[40px]`}
          >
            <span className="block">Turn Your</span>
            <span className="block">Business Into an</span>
            <span className="block bg-linear-to-r from-[#1746F5] via-[#087CF0] to-[#0799ED] bg-clip-text text-transparent">
              Online Store.
            </span>
          </h1>

          <p className="mt-5 max-w-md text-[15px] leading-7 text-[#64748B]">
            Launch, customize and grow your online business with ZyCart. Sell
            products, manage orders and reach more customers from one place.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/onboarding/store-details"
              className="group inline-flex h-12 items-center gap-2 rounded-xl bg-linear-to-r from-[#1746F5] to-[#087CF0] px-6 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1746F5]"
            >
              Create Your Store
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>

            <a
              href="#features"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-700 transition duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-[#1746F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1746F5]"
            >
              Explore Features
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Trust */}
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {trust.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-[13px] font-medium text-[#64748B]"
              >
                <Icon size={16} className="text-[#1746F5]" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* ---------------- RIGHT ---------------- */}
        <div className="relative mx-auto w-full max-w-[660px] lg:ml-auto">
          {/* Store card */}
          <div className="relative rounded-[28px] border border-slate-200/70 bg-white p-5 shadow-[0_30px_80px_-30px_rgba(23,70,245,0.3)] sm:p-6">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-[#1746F5] to-[#0799ED] text-white">
                  <Store size={20} />
                </div>
                <span className={`${display} text-lg font-semibold text-[#0F172A]`}>
                  Aurora Store
                </span>
              </div>

              <div className="flex items-center gap-1 text-[#64748B]">
                <button
                  type="button"
                  aria-label="Search"
                  className="rounded-lg p-2 transition hover:bg-slate-50 hover:text-[#1746F5]"
                >
                  <Search size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Wishlist"
                  className="rounded-lg p-2 transition hover:bg-slate-50 hover:text-[#1746F5]"
                >
                  <Heart size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Cart, 2 items"
                  className="relative rounded-lg p-2 transition hover:bg-slate-50 hover:text-[#1746F5]"
                >
                  <ShoppingBag size={18} />
                  <span className="absolute top-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#1746F5] text-[10px] font-semibold text-white">
                    2
                  </span>
                </button>
              </div>
            </div>

            {/* Banner */}
            <div className="relative mt-5 grid min-h-[240px] grid-cols-2 overflow-hidden rounded-[22px] bg-linear-to-br from-[#1746F5] via-[#087CF0] to-[#0799ED] sm:min-h-[270px]">
              <div className="pointer-events-none absolute -top-16 -left-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />

              <div className="relative z-10 flex flex-col justify-center p-5 sm:p-8">
                <span className="text-xs font-medium text-blue-100">
                  New season collection
                </span>

                <h2
                  className={`${display} mt-3 text-[22px] leading-snug font-semibold text-white sm:text-[28px]`}
                >
                  Discover products made for you.
                </h2>

                <a
                  href="#categories"
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-[#1746F5] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  Shop Now
                  <ArrowRight size={14} />
                </a>
              </div>

              <div className="relative overflow-hidden rounded-l-[28px]">
                <Photo
                  src={bannerImage}
                  alt="Sunglasses on a sunlit surface"
                  className="absolute inset-0 h-full w-full"
                />
                <div className="absolute inset-0 bg-linear-to-r from-[#1746F5]/20 to-transparent" />
              </div>
            </div>

            {/* Popular products */}
            <div className="mt-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  Popular products
                </h3>
                <a
                  href="#categories"
                  className="text-xs font-semibold text-[#1746F5] hover:text-[#087CF0]"
                >
                  View all
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {products.map((product) => (
                  <article
                    key={product.name}
                    className="group min-w-0 rounded-2xl border border-slate-100 p-2 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_30px_-16px_rgba(23,70,245,0.35)]"
                  >
                    <div
                      className={`relative aspect-square overflow-hidden rounded-xl ${product.tint}`}
                    >
                      <Photo
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full transition duration-500 group-hover:scale-105"
                      />
                      <button
                        type="button"
                        aria-label={`Add ${product.name} to wishlist`}
                        className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-500 shadow-sm transition hover:text-[#1746F5]"
                      >
                        <Heart size={13} />
                      </button>
                    </div>

                    <div className="px-1 pt-2.5 pb-1">
                      <h4 className="truncate text-xs font-semibold text-[#0F172A]">
                        {product.name}
                      </h4>
                      <div className="mt-1 flex items-center justify-between">
                        <span className="text-sm font-semibold text-[#1746F5]">
                          {product.price}
                        </span>
                        <span className="flex items-center gap-0.5 text-xs text-[#64748B]">
                          <Star size={12} className="fill-amber-400 text-amber-400" />
                          {product.rating}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Floating: new order */}
          <div className="absolute top-[46%] -left-6 z-20 hidden -translate-y-1/2 items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_16px_40px_-16px_rgba(15,23,42,0.25)] sm:flex lg:-left-10">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0799ED]/10 text-[#0799ED]">
              <CheckCircle2 size={20} />
            </span>
            <div>
              <p className="text-xs font-semibold text-[#0F172A]">
                New order received
              </p>
              <p className="text-xs text-[#64748B]">
                ₹2,499 · just now
              </p>
            </div>
          </div>

          {/* Floating: sales */}
          <div className="absolute -bottom-6 right-6 z-20 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_16px_40px_-16px_rgba(15,23,42,0.25)] sm:right-8">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1746F5]/10 text-[#1746F5]">
              <TrendingUp size={18} />
            </span>
            <div>
              <p className="text-xs text-[#64748B]">
                Sales this week
              </p>
              <p className="text-sm font-semibold text-[#0F172A]">
                +24%
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
