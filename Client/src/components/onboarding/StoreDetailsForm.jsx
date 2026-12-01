
import { Store, ImagePlus, ArrowRight, Info } from "lucide-react";

function StoreDetailsForm() {
  return (
    <div className="space-y-7">

      {/* Store Logo */}
      <div>
        <label className="mb-3 block text-sm font-semibold text-slate-700">
          Store Logo
          <span className="ml-1 font-normal text-slate-400">
            (Optional)
          </span>
        </label>

        <label className="flex w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-8 transition hover:border-[#1746F5] hover:bg-blue-50/40 sm:flex-row sm:gap-5">

          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-xl bg-blue-100 text-[#1746F5] sm:mb-0">
            <ImagePlus size={27} />
          </div>

          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-slate-700">
              Upload your store logo
            </p>
            <p className="mt-1 text-xs text-slate-400">
              PNG, JPG or SVG · Recommended 500 × 500px
            </p>
            <p className="mt-2 text-xs font-semibold text-[#1746F5]">
              Browse files
            </p>
          </div>

          <input
            type="file"
            accept="image/png,image/jpeg,image/svg+xml"
            className="hidden"
          />
        </label>
      </div>

      {/* Store Name */}
      <div>
        <label
          htmlFor="storeName"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Store Name <span className="text-red-500">*</span>
        </label>

        <div className="relative">
          <Store
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            id="storeName"
            type="text"
            placeholder="e.g. Shikha's Fashion Store"
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#1746F5] focus:ring-4 focus:ring-blue-100"
          />
        </div>

        <p className="mt-2 text-xs text-slate-400">
          Choose a unique name that represents your business.
        </p>
      </div>

      {/* Store Description */}
      <div>
        <label
          htmlFor="storeDescription"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Store Description
          <span className="ml-1 font-normal text-slate-400">
            (Optional)
          </span>
        </label>

        <textarea
          id="storeDescription"
          rows={4}
          maxLength={300}
          placeholder="Tell customers a little about your store and what you sell..."
          className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#1746F5] focus:ring-4 focus:ring-blue-100"
        />

        <p className="mt-2 text-xs text-slate-400">
          Maximum 300 characters.
        </p>
      </div>

      {/* Information */}
      <div className="flex items-start gap-3 rounded-xl bg-blue-50 p-4">
        <Info size={18} className="mt-0.5 shrink-0 text-[#1746F5]" />

        <p className="text-xs leading-5 text-slate-600">
          Don't worry! You can change your store name, logo and
          description anytime from your store settings.
        </p>
      </div>

      {/* Footer Actions */}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">

        <p className="text-xs text-slate-400">
          * Required fields
        </p>

        <button
          type="button"
          disabled
          className="flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-[#1746F5] px-6 py-3 text-sm font-semibold text-white opacity-60"
        >
          Continue
          <ArrowRight size={17} />
        </button>

      </div>
    </div>
  );
}

export default StoreDetailsForm;
