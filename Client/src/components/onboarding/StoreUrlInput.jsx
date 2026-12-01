
import {
  Globe,
  Link,
  ShieldCheck,
  Info,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

function StoreUrlInput() {
  return (
    <div className="space-y-7">

      {/* Heading */}
      <div>
        <h3 className="text-sm font-semibold text-slate-800">
          Choose your store address
        </h3>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          Your store will have its own unique web address.
          Customers can use this URL to visit your store.
        </p>
      </div>

      {/* URL Input */}
      <div>
        <label
          htmlFor="storeUrl"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Store URL
        </label>

        <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 transition focus-within:border-[#1746F5] focus-within:ring-4 focus-within:ring-blue-100 sm:flex-row">

          <div className="flex items-center gap-2 bg-slate-50 px-4 py-3 text-sm text-slate-500 sm:border-r sm:border-slate-200">
            <Globe size={17} />
            <span>https://</span>
          </div>

          <input
            id="storeUrl"
            type="text"
            placeholder="your-store-name"
            className="min-w-0 flex-1 px-4 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />

          <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500 sm:border-l sm:border-t-0">
            .zycart.com
          </div>

        </div>

        <p className="mt-2 text-xs text-slate-400">
          Use lowercase letters, numbers and hyphens.
        </p>
      </div>

      {/* URL Preview */}
      <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-5">

        <div className="mb-3 flex items-center gap-2">
          <Link size={17} className="text-[#1746F5]" />

          <h4 className="text-sm font-semibold text-slate-800">
            Your Store Preview
          </h4>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 sm:flex-row sm:items-center">
          <p className="break-all text-sm font-medium text-[#1746F5]">
            your-store-name.zycart.com
          </p>

          <ExternalLink
            size={17}
            className="shrink-0 text-slate-400"
          />
        </div>

        <p className="mt-3 text-xs leading-5 text-slate-500">
          This is how your store address will appear to your customers.
        </p>

      </div>

      {/* Security Info */}
      <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
        <ShieldCheck
          size={19}
          className="mt-0.5 shrink-0 text-emerald-600"
        />

        <div>
          <p className="text-sm font-semibold text-slate-700">
            Your store, your identity
          </p>

          <p className="mt-1 text-xs leading-5 text-slate-500">
            Choose a memorable address that represents your brand.
            You can connect a custom domain later.
          </p>
        </div>
      </div>

      {/* Info */}
      <div className="flex items-start gap-2">
        <Info size={15} className="mt-0.5 shrink-0 text-slate-400" />

        <p className="text-xs leading-5 text-slate-400">
          Store URL availability and uniqueness will be checked
          when we connect the backend.
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">

        <p className="text-xs text-slate-400">
          Choose your store's unique address.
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

export default StoreUrlInput;

