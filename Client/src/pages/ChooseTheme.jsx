
import StoreSetupLayout from "../components/onboarding/StoreSetupLayout";
import ThemeSelector from "../components/onboarding/ThemeSelector";

function ChooseTheme() {
  return (
    <StoreSetupLayout
      activeStep={4}
      title="Choose your store theme"
      description="Pick a storefront design that represents your brand. You can customize it later."
    >
      <ThemeSelector />
    </StoreSetupLayout>
  );
}

export default ChooseTheme;
