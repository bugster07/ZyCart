import StoreSetupLayout from "../components/onboarding/StoreSetupLayout";
import StoreDetailsForm from "../components/onboarding/StoreDetailsForm";

function StoreDetails() {
  return (
    <StoreSetupLayout
      activeStep={1}
      title="Tell us about your store"
      description="Let's start by adding some basic information about your business."
    >
      <StoreDetailsForm />
    </StoreSetupLayout>
  );
}

export default StoreDetails;