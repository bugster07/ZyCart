
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Store,
  ImagePlus,
  ArrowRight,
  Info,
  X,
  Upload,
} from "lucide-react";

import {
  getOnboardingData,
  updateOnboardingData,
} from "../../utils/onboardingStorage";

function StoreDetailsForm() {
  const navigate = useNavigate();
  const savedData = getOnboardingData();

  const [storeName, setStoreName] = useState(savedData.storeName);
  const [description, setDescription] = useState(savedData.description);
  const [logoPreview, setLogoPreview] = useState(savedData.logo);
  const [error, setError] = useState("");

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/svg+xml",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please upload a PNG, JPG or SVG image.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Logo size must be less than 2 MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const imageData = reader.result;

      setLogoPreview(imageData);
      updateOnboardingData({ logo: imageData });
      console.log("Logo saved successfully");

      setError("");
    };

    reader.onerror = () => {
      setError("Unable to read this image. Please try another file.");
    };

    reader.readAsDataURL(file);
  };

  const handleRemoveLogo = () => {
    setLogoPreview("");
    updateOnboardingData({ logo: "" });
    setError("");
  };

  const handleContinue = (e) => {
    e.preventDefault();

    console.log("CONTINUE CLICKED");
    console.log("Store name:", storeName);

    if (!storeName.trim()) {
      setError("Please enter your store name.");
      console.log("Validation failed: Store name is empty");
      return;
    }

    if (storeName.trim().length < 2) {
      setError("Store name must contain at least 2 characters.");
      console.log("Validation failed: Store name too short");
      return;
    }

    try {
      const updatedData = updateOnboardingData({
        storeName: storeName.trim(),
        description: description.trim(),
        logo: logoPreview,
      });

      console.log("ONBOARDING DATA SAVED:", updatedData);

      console.log(
        "SESSION STORAGE:",
        sessionStorage.getItem("zycart-onboarding")
      );

      setError("");
      navigate("/onboarding/business-info");
    } catch (err) {
      console.error("Storage error:", err);
      setError("Unable to save your details. Please try again.");
    }
  };

  return (
    <form onSubmit={handleContinue} className="space-y-7">

      {/* Store Logo */}
      <div>
        <label className="mb-3 block text-sm font-semibold text-slate-700">
          Store Logo
          <span className="ml-1 font-normal text-slate-400">
            (Optional)
          </span>
        </label>

        <div className="flex flex-col gap-4 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center">

          {logoPreview ? (
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-2">
              <img
                src={logoPreview}
                alt="Store logo preview"
                className="h-full w-full object-contain"
              />

              <button
                type="button"
                onClick={handleRemoveLogo}
                className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white"
                aria-label="Remove logo"
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#1746F5]">
              <ImagePlus size={27} />
            </div>
          )}

          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-700">
              {logoPreview ? "Store logo uploaded" : "Upload your store logo"}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              PNG, JPG or SVG · Maximum 2 MB
            </p>

            <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#1746F5] hover:underline">
              <Upload size={14} />
              {logoPreview ? "Change logo" : "Browse files"}

              <input
                type="file"
                accept="image/png,image/jpeg,image/svg+xml"
                onChange={handleLogoChange}
                className="hidden"
              />
            </label>
          </div>
        </div>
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
            value={storeName}
            onChange={(e) => {
              setStoreName(e.target.value);
              setError("");
            }}
            maxLength={60}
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
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell customers a little about your store and what you sell..."
          className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#1746F5] focus:ring-4 focus:ring-blue-100"
        />

        <p className="mt-2 text-right text-xs text-slate-400">
          {description.length}/300 characters
        </p>
      </div>

      {/* Error */}
      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-xs font-medium text-red-600">
          {error}
        </p>
      )}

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

export default StoreDetailsForm;
