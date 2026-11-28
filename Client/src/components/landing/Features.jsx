
import {
  Store,
  Package,
  ShoppingCart,
  Palette,
  BarChart3,
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: Store,
    number: "01",
    title: "Store Management",
    description:
      "Manage your entire online store from one place. Control settings, customers and business operations with ease.",
    tag: "Easy management",
  },
  {
    icon: Package,
    number: "02",
    title: "Product Management",
    description:
      "Add, edit and organize your products effortlessly. Keep your inventory and product catalog always updated.",
    tag: "Smart inventory",
  },
  {
    icon: ShoppingCart,
    number: "03",
    title: "Order Management",
    description:
      "Manage customer orders, monitor order status and keep every purchase organized from a single dashboard.",
    tag: "Smooth operations",
  },
  {
    icon: Palette,
    number: "04",
    title: "Custom Store Design",
    description:
      "Create a storefront that reflects your brand with beautiful layouts, customizable themes and styling.",
    tag: "Your brand identity",
  },
  {
    icon: BarChart3,
    number: "05",
    title: "Analytics & Insights",
    description:
      "Understand sales, customer activity and store performance with useful insights to grow your business.",
    tag: "Business insights",
  },
  {
    icon: ShieldCheck,
    number: "06",
    title: "Secure Payments",
    description:
      "Offer a smooth checkout experience and integrate trusted payment gateway solutions for your customers.",
    tag: "Secure checkout",
  },
];

function Features() {
  return (
   <section
  id="features"
  className="relative bg-[#F8FAFF] px-5 pt-10 pb-16 sm:px-8 lg:pt-12 lg:pb-20"
>
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-72 w-72 rounded-full bg-blue-200/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 -z-10 h-80 w-80 rounded-full bg-indigo-200/20 blur-[110px]" />

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm shadow-blue-100/50">
            <Sparkles size={14} className="text-blue-600" />
            <span className="text-[10px] font-bold uppercase tracking-[2px] text-blue-700">
              Powerful Store Tools
            </span>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[42px]">
            Everything You Need
            <span className="mt-1 block bg-gradient-to-r from-[#1746F5] via-[#0867F5] to-[#087CF0] bg-clip-text text-transparent">
              To Grow Your Business
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-[13px] leading-7 text-slate-500 sm:text-sm">
            From managing products to tracking orders, ZyCart brings all
            your essential e-commerce tools together in one powerful platform.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_4px_20px_rgba(15,23,42,0.025)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(37,99,235,0.10)] sm:p-7"
              >
                {/* Hover Background */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-blue-50 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                {/* Card Top */}
                <div className="relative flex items-start justify-between">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100/80 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-[#1746F5] group-hover:to-[#087CF0] group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-500/20">
                    <Icon size={22} strokeWidth={1.9} />
                  </div>

                  <span className="text-[11px] font-bold tracking-widest text-slate-300 transition-colors group-hover:text-blue-500">
                    {feature.number}
                  </span>
                </div>

                {/* Card Content */}
                <div className="relative mt-6">
                  <h3 className="text-[17px] font-bold tracking-tight text-slate-900 transition-colors group-hover:text-blue-700">
                    {feature.title}
                  </h3>

                  <p className="mt-3 min-h-[66px] text-[12px] leading-[1.8] text-slate-500 sm:text-[13px]">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Tag */}
                <div className="relative mt-6 flex items-center justify-between border-t border-slate-100 pt-4">

                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={13} className="text-blue-500" />
                    <span className="text-[10px] font-semibold text-slate-500">
                      {feature.tag}
                    </span>
                  </div>

                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    <ArrowUpRight size={14} />
                  </div>
                </div>

              </div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-blue-50 p-6 sm:flex-row sm:px-8">

          <div>
            <h3 className="text-[16px] font-bold text-slate-900">
              Everything working together.
              <span className="text-blue-600"> One powerful platform.</span>
            </h3>

            <p className="mt-1 text-[12px] text-slate-500">
              Simplify your business operations with ZyCart.
            </p>
          </div>

          <a
            href="/signup"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#1746F5] to-[#087CF0] px-5 py-3 text-[11px] font-bold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            Explore ZyCart
            <ArrowUpRight size={15} />
          </a>

        </div>

      </div>
    </section>
  );
}

export default Features;
