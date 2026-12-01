
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Shirt,
  Monitor,
  Sparkles,
  Home,
  Utensils,
  Dumbbell,
  Briefcase,
  ArrowLeft,
  ArrowRight,
  Package,
  Laptop,
  Wrench,
} from "lucide-react";

import {
  getOnboardingData,
  updateOnboardingData,
} from "../../utils/onboardingStorage";

// Business Categories
const categories = [
  { name: "Fashion & Clothing", icon: Shirt },
  { name: "Electronics", icon: Monitor },
  { name: "Beauty & Personal Care", icon: Sparkles },
  { name: "Home & Living", icon: Home },
  { name: "Food & Beverages", icon: Utensils },
  { name: "Sports & Fitness", icon: Dumbbell },
  { name: "Other", icon: Briefcase },
];

// Product Types
const productTypes = [
  {
    name: "Physical Products",
    description: "Products that need shipping and delivery.",
    icon: Package,
  },
  {
    name: "Digital Products",
    description: "E-books, courses, downloads and more.",
    icon: Laptop,
  },
  {
    name: "Services",
    description: "Consulting, bookings and other services.",
    icon: Wrench,
  },
];

// Countries
const countries = [
  { name: "India", currency: "INR" },
  { name: "United States", currency: "USD" },
  { name: "United Kingdom", currency: "GBP" },
  { name: "Canada", currency: "CAD" },
  { name: "Australia", currency: "AUD" },
  { name: "United Arab Emirates", currency: "AED" },
];

const currencies = ["INR", "USD", "GBP", "EUR", "CAD", "AUD", "AED"];

function BusinessCategory() {
  const navigate = useNavigate();

  // Load previously saved data
  const savedData = getOnboardingData();

  const [category, setCategory] = useState(savedData.category);
  const [productType, setProductType] = useState(savedData.productType);
  const [country, setCountry] = useState(savedData.country);
  const [currency, setCurrency] = useState(savedData.currency);
  const [error, setError] = useState("");

  // Country selection
  const handleCountryChange = (value) => {
    setCountry(value);

    const selectedCountry = countries.find(
      (item) => item.name === value
    );

    if (selectedCountry) {
      setCurrency(selectedCountry.currency);
    }

    setError("");
  };

  // Continue button
  const handleContinue = (e) => {
    e.preventDefault();

    console.log("BUSINESS CONTINUE CLICKED");

    console.log("Selected Details:", {
      category,
      productType,
      country,
      currency,
    });

    // Validation
    if (!category || !productType || !country || !currency) {
      console.log("VALIDATION FAILED");

      setError("Please complete all required fields.");
      return;
    }

    try {
      // Save business information
      const updatedData = updateOnboardingData({
        category,
        productType,
        country,
        currency,
      });

      console.log("BUSINESS DATA SAVED:", updatedData);

      console.log(
        "STORAGE CHECK:",
        sessionStorage.getItem("zycart-onboarding")
      );

      setError("");

      // Navigate to next step
      navigate("/onboarding/store-url");
    } catch (err) {
      console.error("BUSINESS STORAGE ERROR:", err);

      setError("Unable to save business details. Please try again.");
    }
  };

  return (
    <form onSubmit={handleContinue} className="space-y-7">

      {/* Business Category */}
      <section>
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-slate-800">
            What category best describes your business?
            <span className="ml-1 text-red-500">*</span>
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            Select the category that matches your store.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {categories.map((item) => {
            const Icon = item.icon;
            const selected = category === item.name;

            return (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  setCategory(item.name);
                  setError("");
                }}
                className={`flex min-h-24 flex-col items-start justify-center gap-3 rounded-xl border p-4 text-left transition ${
                  selected
                    ? "border-[#1746F5] bg-blue-50 ring-2 ring-blue-100"
                    : "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50"
                }`}
              >
                <Icon
                  size={21}
                  className={
                    selected ? "text-[#1746F5]" : "text-slate-500"
                  }
                />

                <span
                  className={`text-xs font-semibold ${
                    selected ? "text-[#1746F5]" : "text-slate-700"
                  }`}
                >
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Product Type */}
      <section>
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-slate-800">
            What do you plan to sell?
            <span className="ml-1 text-red-500">*</span>
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            Choose the type of products or services you offer.
          </p>
        </div>

        <div className="space-y-3">
          {productTypes.map((item) => {
            const Icon = item.icon;
            const selected = productType === item.name;

            return (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  setProductType(item.name);
                  setError("");
                }}
                className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                  selected
                    ? "border-[#1746F5] bg-blue-50 ring-2 ring-blue-100"
                    : "border-slate-200 bg-white hover:border-blue-300"
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
                    selected
                      ? "bg-blue-100 text-[#1746F5]"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  <Icon size={21} />
                </div>

                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-800">
                    {item.name}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {item.description}
                  </p>
                </div>

                <div
                  className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                    selected
                      ? "border-[#1746F5] bg-[#1746F5]"
                      : "border-slate-300"
                  }`}
                >
                  {selected && (
                    <span className="h-2 w-2 rounded-full bg-white" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Country and Currency */}
      <section>
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-slate-800">
            Business Location
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            Choose your business country and store currency.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">

          {/* Country */}
          <div>
            <label
              htmlFor="country"
              className="mb-2 block text-xs font-semibold text-slate-700"
            >
              Country <span className="text-red-500">*</span>
            </label>

            <select
              id="country"
              value={country}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-[#1746F5] focus:ring-4 focus:ring-blue-100"
            >
              <option value="">Select country</option>

              {countries.map((item) => (
                <option key={item.name} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          {/* Currency */}
          <div>
            <label
              htmlFor="currency"
              className="mb-2 block text-xs font-semibold text-slate-700"
            >
              Store Currency <span className="text-red-500">*</span>
            </label>

            <select
              id="currency"
              value={currency}
              onChange={(e) => {
                setCurrency(e.target.value);
                setError("");
              }}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-[#1746F5] focus:ring-4 focus:ring-blue-100"
            >
              <option value="">Select currency</option>

              {currencies.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Error Message */}
      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-xs font-medium text-red-600">
          {error}
        </p>
      )}

      {/* Navigation */}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">

        <button
          type="button"
          onClick={() => navigate("/onboarding/store-details")}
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

export default BusinessCategory;
