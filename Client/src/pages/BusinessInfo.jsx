
import StoreSetupLayout from "../components/onboarding/StoreSetupLayout";
import BusinessCategory from "../components/onboarding/BusinessCategory";

function BusinessInfo() {
  return (
    <StoreSetupLayout
      activeStep={2}
      title="Tell us about your business"
      description="Help us understand your business so we can personalize your store setup."
    >
      <BusinessCategory />
    </StoreSetupLayout>
  );
}

export default BusinessInfo;
