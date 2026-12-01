
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Landing Components
import Navbar from "./components/landing/Navbar";
import Hero from "./components/landing/Hero";
import Features from "./components/landing/Features";
import Footer from "./components/landing/Footer";

// Authentication Layout
import AuthLayout from "./components/auth/AuthLayout";

// Authentication Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import VerifyEmail from "./pages/VerifyEmail";

// Onboarding Pages
import StoreDetails from "./pages/StoreDetails";
import BusinessInfo from "./pages/BusinessInfo";
import StoreUrl from "./pages/StoreUrl";
import ChooseTheme from "./pages/ChooseTheme";
import ReviewSetup from "./pages/ReviewSetup";
import SetupSuccess from "./pages/SetupSuccess";

// Landing Page
function LandingPage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Features />
      </main>

      <Footer />
    </>
  );
}

// Main App
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Authentication Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />
          <Route
            path="/reset-password/:token"
            element={<ResetPassword />}
          />
          <Route
            path="/verify-email"
            element={<VerifyEmail />}
          />
        </Route>

        {/* Onboarding Routes */}
        <Route
          path="/onboarding/store-details"
          element={<StoreDetails />}
        />

        <Route
          path="/onboarding/business-info"
          element={<BusinessInfo />}
        />

        <Route
          path="/onboarding/store-url"
          element={<StoreUrl />}
        />

        <Route
          path="/onboarding/choose-theme"
          element={<ChooseTheme />}
        />

        {/* Final Review */}
        <Route
          path="/onboarding/review"
          element={<ReviewSetup />}
        />

        {/* Setup Success */}
        <Route
          path="/onboarding/setup-success"
          element={<SetupSuccess />}
        />

        {/* Unknown Routes */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
