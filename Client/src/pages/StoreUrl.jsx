
import StoreSetupLayout from "../components/onboarding/StoreSetupLayout";
import StoreUrlInput from "../components/onboarding/StoreUrlInput";

function StoreUrl() {
  return (
    <StoreSetupLayout
      activeStep={3}
      title="Choose your store URL"
      description="Create a unique web address for your store. Your customers will use this URL to discover and visit your online shop."
    >
      <StoreUrlInput />
    </StoreSetupLayout>
  );
}

export default StoreUrl;
