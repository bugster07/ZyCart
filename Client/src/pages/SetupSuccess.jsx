
import { useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  Store,
  ArrowRight,
  Globe,
  Palette,
  MapPin,
  Package,
} from "lucide-react";

import { getOnboardingData } from "../utils/onboardingStorage";

function SetupSuccess() {
  const navigate = useNavigate();
  const store = getOnboardingData();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFF] px-4 py-10">
      <div className="w-full max-w-lg rounded-2xl border border-slate-100 bg-white p-7 text-center shadow-sm sm:p-10">

        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
          <CheckCircle2 size={36} />
        </div>

        <h1 className="text-2xl font-bold text-slate-800">
          Setup Completed!
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Your basic store setup details have been saved.
          You're ready for the next stage.
        </p>

        {/* Store Logo */}
        {store.logo && (
          <img
            src={store.logo}
            alt="Store logo"
            className="mx-auto mt-5 h-16 w-16 rounded-xl border border-slate-100 bg-white object-contain p-2"
          />
        )}

        {/* Store Summary */}
        <div className="my-7 rounded-xl border border-slate-100 bg-slate-50 p-4 text-left">

          <div className="mb-4 flex items-center gap-2">
            <Store size={18} className="text-[#1746F5]" />

            <span className="text-sm font-semibold text-slate-700">
              Store Summary
            </span>
          </div>

          <div className="space-y-4 text-xs">

            <div className="flex justify-between gap-3">
              <span className="text-slate-400">Store Name</span>
              <span className="text-right font-semibold text-slate-700">
                {store.storeName || "Not provided"}
              </span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-slate-400">Description</span>
              <span className="max-w-[60%] text-right font-semibold text-slate-700">
                {store.description || "Not provided"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-1 text-slate-400">
                <Package size={13} />
                Category
              </span>
              <span className="text-right font-semibold text-slate-700">
                {store.category || "Not selected"}
              </span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-slate-400">Product Type</span>
              <span className="text-right font-semibold text-slate-700">
                {store.productType || "Not selected"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-1 text-slate-400">
                <MapPin size={13} />
                Country
              </span>
              <span className="font-semibold text-slate-700">
                {store.country || "Not selected"}
              </span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-slate-400">Currency</span>
              <span className="font-semibold text-slate-700">
                {store.currency || "Not selected"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-1 text-slate-400">
                <Globe size={13} />
                Store URL
              </span>
              <span className="text-right font-semibold text-slate-700">
                {store.storeUrl
                  ? `${store.storeUrl}.zycart.com`
                  : "Not provided"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-1 text-slate-400">
                <Palette size={13} />
                Theme
              </span>
              <span className="font-semibold capitalize text-slate-700">
                {store.theme || "Not selected"}
              </span>
            </div>

          </div>
        </div>

        <button
          onClick={() => navigate("/")}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1746F5] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Back to Home
          <ArrowRight size={17} />
        </button>

        <p className="mt-4 text-[11px] text-slate-400">
          This is a frontend demo. Your store is not published yet.
        </p>
      </div>
    </div>
  );
}

export default SetupSuccess;
