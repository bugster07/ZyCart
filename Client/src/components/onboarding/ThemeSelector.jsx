
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  ArrowRight,
  LayoutTemplate,
  Palette,
  ShoppingBag,
} from "lucide-react";

const themes = [
  {
    id: "minimal",
    name: "Minimal",
    description: "Clean, simple and distraction-free.",
    accent: "#64748B",
    background: "#F8FAFC",
    button: "#334155",
    icon: LayoutTemplate,
  },
  {
    id: "modern",
    name: "Modern",
    description: "Fresh gradients and bold highlights.",
    accent: "#1746F5",
    background: "#EFF6FF",
    button: "#1746F5",
    icon: Palette,
  },
  {
    id: "classic",
    name: "Classic",
    description: "Elegant styling with a timeless feel.",
    accent: "#A16207",
    background: "#FFFBEB",
    button: "#92400E",
    icon: ShoppingBag,
  },
];

function ThemeSelector() {
  const navigate = useNavigate();

  const savedTheme = sessionStorage.getItem("zycart-theme") || "";

  const [selectedTheme, setSelectedTheme] = useState(savedTheme);
  const [error, setError] = useState("");

  const activeTheme = themes.find(
    (theme) => theme.id === selectedTheme
  );

  const handleFinish = (e) => {
    e.preventDefault();

    if (!selectedTheme) {
      setError("Please select a theme to continue.");
      return;
    }

    sessionStorage.setItem("zycart-theme", selectedTheme);

    // Temporary completion until the final review flow is implemented.
    navigate("/onboarding/setup-success");
  };

  return (
    <form onSubmit={handleFinish} className="space-y-7">

      {/* Theme Options */}
      <section>
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-slate-800">
            Select a storefront theme
            <span className="ml-1 text-red-500">*</span>
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Choose a design that matches your brand.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {themes.map((theme) => {
            const Icon = theme.icon;
            const selected = selectedTheme === theme.id;

            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => {
                  setSelectedTheme(theme.id);
                  setError("");
                }}
                className={`relative rounded-xl border p-3 text-left transition ${
                  selected
                    ? "border-[#1746F5] bg-blue-50/50 ring-2 ring-blue-100"
                    : "border-slate-200 bg-white hover:border-blue-300"
                }`}
              >
                {/* Theme Mini Preview */}
                <div
                  className="mb-3 overflow-hidden rounded-lg border border-slate-100 p-3"
                  style={{ backgroundColor: theme.background }}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <div
                        className="h-4 w-4 rounded"
                        style={{ backgroundColor: theme.accent }}
                      />
                      <span className="text-[9px] font-bold text-slate-700">
                        YOUR STORE
                      </span>
                    </div>

                    <ShoppingBag size={12} className="text-slate-500" />
                  </div>

                  <div className="mb-3 rounded-md bg-white p-3">
                    <div className="mb-2 h-2 w-3/4 rounded bg-slate-200" />
                    <div className="mb-3 h-1.5 w-1/2 rounded bg-slate-100" />

                    <div className="grid grid-cols-2 gap-2">
                      <div className="h-12 rounded bg-slate-100" />
                      <div className="h-12 rounded bg-slate-100" />
                    </div>

                    <div
                      className="mt-3 h-5 w-16 rounded"
                      style={{ backgroundColor: theme.button }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Icon
                      size={16}
                      className={
                        selected ? "text-[#1746F5]" : "text-slate-500"
                      }
                    />

                    <span className="text-sm font-semibold text-slate-800">
                      {theme.name}
                    </span>
                  </div>

                  {selected && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1746F5] text-white">
                      <Check size={13} />
                    </span>
                  )}
                </div>

                <p className="mt-1 text-[11px] leading-4 text-slate-400">
                  {theme.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected Theme Preview */}
      {activeTheme && (
        <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">
          <div className="flex items-center gap-2">
            <Check size={17} className="text-[#1746F5]" />
            <p className="text-sm font-semibold text-slate-700">
              {activeTheme.name} theme selected
            </p>
          </div>

          <p className="mt-1 pl-6 text-xs text-slate-500">
            You can customize your storefront design later.
          </p>
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-xs font-medium text-red-600">
          {error}
        </p>
      )}

      {/* Navigation */}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => navigate("/onboarding/store-url")}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#1746F5] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
        >
          Finish Setup
          <Check size={17} />
        </button>
      </div>
    </form>
  );
}

export default ThemeSelector;
