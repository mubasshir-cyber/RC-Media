import HomePage from "../pages/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ScrollToTop from "../components/ScrollToTop";

import Projects from "../pages/Work/work";
import Halcyon from "../pages/Work/halcyon";
import LumenSkincare from "../pages/Work/lumen-skincare";
import Nordhaus from "../pages/Work/nordhaus";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        {/* Home */}
        <Route path="/" element={<HomePage />} />

        {/* All Projects */}
        <Route path="/work" element={<Projects />} />

        {/* Case Studies */}
        <Route path="/work/halcyon" element={<Halcyon />} />

        <Route path="/work/lumen-skincare" element={<LumenSkincare />} />

        <Route path="/work/nordhaus" element={<Nordhaus />} />
      </Routes>
    </BrowserRouter>
  );
}
