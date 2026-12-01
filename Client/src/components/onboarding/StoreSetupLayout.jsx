
import { Store } from "lucide-react";
import SetupProgress from "./SetupProgress";

function StoreSetupLayout({
  activeStep = 1,
  title,
  description,
  children,
}) {
  return (
    <div className="min-h-screen bg-[#F8FAFF] px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <header className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1746F5] text-white shadow-md shadow-blue-200">
              <Store size={21} />
            </div>

            <span className="text-xl font-bold tracking-tight text-slate-900">
              ZyCart<span className="text-[#1746F5]">.</span>
            </span>
          </div>

          <p className="hidden text-sm text-slate-500 sm:block">
            Store Setup
          </p>
        </header>

        {/* Progress Steps */}
        <div className="mb-10">
          <SetupProgress activeStep={activeStep} />
        </div>

        {/* Main Content */}
        <main className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_10px_40px_rgba(15,23,42,0.05)]">

          {/* Page Heading */}
          <div className="border-b border-slate-100 px-5 py-6 sm:px-9 sm:py-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#1746F5]">
              Step {activeStep} of 4
            </p>

            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              {title}
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
              {description}
            </p>
          </div>

          {/* Dynamic Page Content */}
          <div className="px-5 py-7 sm:px-9 sm:py-9">
            {children}
          </div>

        </main>

        {/* Footer */}
        <footer className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} ZyCart. All rights reserved.
          </p>

          <p>
            Need help?{" "}
            <a
              href="mailto:support@zycart.com"
              className="font-medium text-[#1746F5] hover:underline"
            >
              Contact Support
            </a>
          </p>
        </footer>

      </div>
    </div>
  );
}

export default StoreSetupLayout;
