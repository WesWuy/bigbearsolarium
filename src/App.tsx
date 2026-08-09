import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import { Footer } from "./components/Footer";
import { trackPageView } from "./lib/tracking";
import { applyRouteMeta } from "./lib/routeMeta";

const ThankYou = lazy(() => import("./pages/ThankYou"));
const Privacy = lazy(() => import("./pages/Privacy"));

function TrackedRoutes() {
  const location = useLocation();

  useEffect(() => {
    applyRouteMeta(location.pathname);
    trackPageView();
    if (location.pathname !== "/") window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    /* BASE_URL is "/" for the production domain and "/bigbearsolarium/" for the
       GitHub Pages staging build; routes break without it there. */
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <TrackedRoutes />
      <Footer />
    </BrowserRouter>
  );
}
