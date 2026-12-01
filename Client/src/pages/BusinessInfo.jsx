
import StoreSetupLayout from "../components/onboarding/StoreSetupLayout";
import BusinessCategory from "../components/onboarding/BusinessCategory";

function BusinessInfo() {
  return (
    <StoreSetupLayout
      activeStep={2}
      title="What does your business sell?"
      description="Choose the category that best describes your business. This helps us personalize your store experience."
    >
      <BusinessCategory />
    </StoreSetupLayout>
  );
}

export default BusinessInfo;
