
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Globe,
  ArrowLeft,
  ArrowRight,
  Info,
  AlertCircle,
  Link as LinkIcon,
} from "lucide-react";

import {
  getOnboardingData,
  updateOnboardingData,
} from "../../utils/onboardingStorage";

function StoreUrlInput() {
  const navigate = useNavigate();

  const savedData = getOnboardingData();

  const [storeSlug, setStoreSlug] = useState(savedData.storeUrl);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const value = e.target.value
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "")
      .replace(/-+/g, "-");

    setStoreSlug(value);

    // Save the URL in shared onboarding storage
    updateOnboardingData({ storeUrl: value });

    setError("");
  };

  const validateSlug = () => {
    if (!storeSlug.trim()) {
      setError("Please enter your store URL.");
      return false;
    }

    if (storeSlug.length < 3) {
      setError("Store URL must contain at least 3 characters.");
      return false;
    }

    if (storeSlug.length > 30) {
      setError("Store URL cannot exceed 30 characters.");
      return false;
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(storeSlug)) {
      setError(
        "Use lowercase letters, numbers and single hyphens only."
      );
      return false;
    }

    return true;
  };

  const handleContinue = (e) => {
    e.preventDefault();

    if (!validateSlug()) return;

    updateOnboardingData({ storeUrl: storeSlug });

    setError("");
    navigate("/onboarding/choose-theme");
  };

  return (
    <form onSubmit={handleContinue} className="space-y-7">

      {/* URL Input */}
      <section>
        <label
          htmlFor="storeUrl"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Your Store URL
          <span className="ml-1 text-red-500">*</span>
        </label>

        <p className="mb-4 text-xs leading-5 text-slate-400">
          Choose a unique address for your online store. Customers
          will use this URL to visit your store.
        </p>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
          <div className="relative flex-1">
            <Globe
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              id="storeUrl"
              type="text"
              value={storeSlug}
              onChange={handleChange}
              maxLength={30}
              placeholder="your-store-name"
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#1746F5] focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
            <span className="text-sm font-medium text-slate-500">
              .zycart.com
            </span>
          </div>
        </div>

        <p className="mt-2 text-xs text-slate-400">
          3–30 characters. Lowercase letters, numbers and hyphens.
        </p>
      </section>

      {/* URL Preview */}
      <section className="rounded-xl border border-blue-100 bg-blue-50/60 p-5">
        <div className="mb-3 flex items-center gap-2">
          <LinkIcon size={17} className="text-[#1746F5]" />

          <p className="text-xs font-semibold text-slate-700">
            Store URL Preview
          </p>
        </div>

        <div className="break-all rounded-lg border border-blue-100 bg-white px-4 py-3">
          <span className="text-sm font-semibold text-[#1746F5]">
            {storeSlug || "your-store-name"}
          </span>

          <span className="text-sm text-slate-500">
            .zycart.com
          </span>
        </div>

        <p className="mt-3 text-xs leading-5 text-slate-500">
          This is a preview only. Actual URL availability will be
          verified when connected to the backend.
        </p>
      </section>

      {/* Information */}
      <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
        <Info
          size={18}
          className="mt-0.5 shrink-0 text-[#1746F5]"
        />

        <p className="text-xs leading-5 text-slate-600">
          Choose carefully! Your store URL may be difficult to
          change after your store is published.
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-2 rounded-lg bg-red-50 px-4 py-3 text-xs font-medium text-red-600">
          <AlertCircle size={16} className="shrink-0" />
          {error}
        </div>
      )}

      {/* Navigation */}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => navigate("/onboarding/business-info")}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#1746F5] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
        >
          Continue
          <ArrowRight size={17} />
        </button>
      </div>
    </form>
  );
}

export default StoreUrlInput;
