import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { SessionProvider } from "@/hooks/useSession";
import { CustomHandwritingGeneratorPage } from "@/pages/CustomHandwritingGeneratorPage";
import { FaqPage } from "@/pages/FaqPage";
import { HandwritingLandingPage } from "@/pages/HandwritingLandingPage";
import { HindiPage } from "@/pages/HindiPage";
import { HomePage } from "@/pages/HomePage";
import { LegalPage } from "@/pages/LegalPage";
import { LoginPage } from "@/pages/LoginPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { PricingPage } from "@/pages/PricingPage";
import { RegisterPage } from "@/pages/RegisterPage";
import { WordToHandwritingPage } from "@/pages/WordToHandwritingPage";
import { LANDING_PAGES, MERGED_HOME_PATHS } from "../shared/landing-pages.ts";

function ScrollToHash() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash.startsWith("#editor")) {
      const el = document.getElementById("editor");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [location.pathname, location.hash]);
  return null;
}

function MergedHomeRedirect() {
  const { search, hash } = useLocation();
  return <Navigate to={{ pathname: "/", search, hash }} replace />;
}

export function App() {
  return (
    <SessionProvider>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/custom-handwriting-generator" element={<CustomHandwritingGeneratorPage />} />
        <Route path="/word-to-handwriting" element={<WordToHandwritingPage />} />
        <Route path="/hindi" element={<HindiPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/privacy" element={<LegalPage id="privacy" />} />
        <Route path="/terms" element={<LegalPage id="terms" />} />
        <Route path="/cookie" element={<LegalPage id="cookie" />} />
        <Route path="/refund" element={<LegalPage id="refund" />} />
        <Route path="/acceptable-use" element={<LegalPage id="acceptable-use" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/signup" element={<Navigate to="/register" replace />} />
        <Route path="/sign-up" element={<Navigate to="/register" replace />} />
        <Route path="/create-account" element={<Navigate to="/register" replace />} />
        {MERGED_HOME_PATHS.map((path) => (
          <Route key={path} path={path} element={<MergedHomeRedirect />} />
        ))}
        {LANDING_PAGES.map((page) => (
          <Route
            key={page.slug}
            path={page.canonicalPath}
            element={<HandwritingLandingPage slug={page.slug} />}
          />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SessionProvider>
  );
}
