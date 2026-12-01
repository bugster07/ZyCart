
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Store,
  ArrowLeft,
  ArrowRight,
  Pencil,
  Globe,
  MapPin,
  Package,
  Palette,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { getOnboardingData } from "../utils/onboardingStorage";

function ReviewSetup() {
  const navigate = useNavigate();
  const store = getOnboardingData();
  const [error, setError] = useState("");

  const handleCreateStore = () => {
    // Validate Store Details
    if (!store.storeName?.trim()) {
      setError("Please add your store name first.");
      navigate("/onboarding/store-details");
      return;
    }

    // Validate Business Information
    if (
      !store.category ||
      !store.productType ||
      !store.country ||
      !store.currency
    ) {
      setError("Please complete your business information.");
      navigate("/onboarding/business-info");
      return;
    }

    // Validate Store URL
    if (!store.storeUrl) {
      setError("Please choose your store URL.");
      navigate("/onboarding/store-url");
      return;
    }

    // Validate Theme
    if (!store.theme) {
      setError("Please select a store theme.");
      navigate("/onboarding/choose-theme");
      return;
    }

    // All frontend validations passed
    navigate("/onboarding/setup-success");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFF] px-4 py-10">
      <div className="mx-auto max-w-3xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-[#1746F5]">
            <CheckCircle2 size={28} />
          </div>

          <p className="text-xs font-bold uppercase tracking-wider text-[#1746F5]">
            Final Step
          </p>

          <h1 className="mt-2 text-2xl font-bold text-slate-800">
            Review Your Store
          </h1>

          <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-500">
            Review your information before creating your store.
            You can go back and edit any section.
          </p>
        </div>

        {/* Store Details */}
        <section className="mb-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Store size={19} className="text-[#1746F5]" />
              <h2 className="text-sm font-bold text-slate-800">
                Store Details
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate("/onboarding/store-details")}
              className="flex items-center gap-1 text-xs font-semibold text-[#1746F5] hover:underline"
            >
              <Pencil size={13} />
              Edit
            </button>
          </div>

          {store.logo && (
            <img
              src={store.logo}
              alt="Store logo"
              className="mb-4 h-16 w-16 rounded-xl border border-slate-100 bg-white object-contain p-2"
            />
          )}

          <div className="space-y-4">
            <ReviewRow label="Store Name" value={store.storeName} />
            <ReviewRow label="Description" value={store.description} />
          </div>
        </section>

        {/* Business Information */}
        <section className="mb-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Package size={19} className="text-[#1746F5]" />
              <h2 className="text-sm font-bold text-slate-800">
                Business Information
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate("/onboarding/business-info")}
              className="flex items-center gap-1 text-xs font-semibold text-[#1746F5] hover:underline"
            >
              <Pencil size={13} />
              Edit
            </button>
          </div>

          <div className="space-y-4">
            <ReviewRow label="Category" value={store.category} />
            <ReviewRow label="Product Type" value={store.productType} />

            <ReviewRow
              label="Country"
              value={store.country}
              icon={<MapPin size={13} />}
            />

            <ReviewRow label="Currency" value={store.currency} />
          </div>
        </section>

        {/* Store URL */}
        <section className="mb-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe size={19} className="text-[#1746F5]" />
              <h2 className="text-sm font-bold text-slate-800">
                Store URL
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate("/onboarding/store-url")}
              className="flex items-center gap-1 text-xs font-semibold text-[#1746F5] hover:underline"
            >
              <Pencil size={13} />
              Edit
            </button>
          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-3">
            <p className="break-all text-sm font-semibold text-[#1746F5]">
              {store.storeUrl
                ? `${store.storeUrl}.zycart.com`
                : "Not provided"}
            </p>
          </div>
        </section>

        {/* Theme */}
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Palette size={19} className="text-[#1746F5]" />
              <h2 className="text-sm font-bold text-slate-800">
                Store Theme
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate("/onboarding/choose-theme")}
              className="flex items-center gap-1 text-xs font-semibold text-[#1746F5] hover:underline"
            >
              <Pencil size={13} />
              Edit
            </button>
          </div>

          <ReviewRow
            label="Selected Theme"
            value={store.theme}
            capitalize
          />
        </section>

        {/* Error */}
        {error && (
          <div className="mb-5 flex items-center gap-2 rounded-xl bg-red-50 p-4 text-xs font-medium text-red-600">
            <AlertCircle size={17} />
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={() => navigate("/onboarding/choose-theme")}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <button
            type="button"
            onClick={handleCreateStore}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#1746F5] px-7 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
          >
            Create Store
            <ArrowRight size={17} />
          </button>
        </div>

        <p className="mt-4 text-center text-xs text-slate-400">
          Your store details can be customized later.
        </p>
      </div>
    </div>
  );
}

function ReviewRow({ label, value, icon, capitalize = false }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="flex shrink-0 items-center gap-1 text-xs text-slate-400">
        {icon}
        {label}
      </span>

      <span
        className={`max-w-[65%] break-words text-right text-xs font-semibold text-slate-700 ${
          capitalize ? "capitalize" : ""
        }`}
      >
        {value || "Not provided"}
      </span>
    </div>
  );
}

export default ReviewSetup;
