
const STORAGE_KEY = "zycart-onboarding";

const initialOnboardingData = {
  storeName: "",
  description: "",
  logo: "",
  category: "",
  productType: "",
  country: "",
  currency: "",
  storeUrl: "",
  theme: "",
};

// Get saved onboarding data
export function getOnboardingData() {
  try {
    // First check permanent storage
    let savedData = localStorage.getItem(STORAGE_KEY);

    // Migrate existing session data if needed
    if (!savedData) {
      savedData = sessionStorage.getItem(STORAGE_KEY);

      if (savedData) {
        localStorage.setItem(STORAGE_KEY, savedData);
        sessionStorage.removeItem(STORAGE_KEY);
      }
    }

    if (!savedData) {
      return { ...initialOnboardingData };
    }

    return {
      ...initialOnboardingData,
      ...JSON.parse(savedData),
    };
  } catch (error) {
    console.error("Unable to read onboarding data:", error);
    return { ...initialOnboardingData };
  }
}

// Update onboarding data
export function updateOnboardingData(updates) {
  const currentData = getOnboardingData();

  const updatedData = {
    ...currentData,
    ...updates,
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedData)
  );

  return updatedData;
}

// Clear onboarding data when required
export function clearOnboardingData() {
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);
}
