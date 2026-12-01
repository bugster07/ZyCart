
import StoreSetupLayout from "../components/onboarding/StoreSetupLayout";
import StoreUrlInput from "../components/onboarding/StoreUrlInput";

function StoreUrl() {
  return (
    <StoreSetupLayout
      activeStep={3}
      title="Choose your store URL"
      description="Give your online store a unique address that customers can easily remember."
    >
      <StoreUrlInput />
    </StoreSetupLayout>
  );
}

export default StoreUrl;
