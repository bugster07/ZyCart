
import StoreSetupLayout from "../components/onboarding/StoreSetupLayout";
import ThemeSelector from "../components/onboarding/ThemeSelector";

function ChooseTheme() {
  return (
    <StoreSetupLayout
      activeStep={4}
      title="Choose your store theme"
      description="Give your store a unique identity. Select a design that matches your brand and creates a great shopping experience."
    >
      <ThemeSelector />
    </StoreSetupLayout>
  );
}

export default ChooseTheme;
