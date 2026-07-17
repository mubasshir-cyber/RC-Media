import HomePage from "../pages/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ScrollToTop from "../components/ScrollToTop";

import Projects from "../pages/Work/work";
import LumenSkincare from "../pages/Work/lumen-skincare";
import Nordhaus from "../pages/Work/nordhaus";
import WorkDetails from "@/pages/Work/WorkDetails";
import { Loader } from "@/pages/Loader";
import { Cursor } from "@/pages/cursor";
import { Nav } from "@/pages/Nav";
import { Footer } from "@/pages/footer";


export default function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Loader />
      <Cursor />
      <Nav />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/work" element={<Projects />} />

        <Route path="/work/:slug" element={<WorkDetails />} />

      </Routes>
      <Footer />

    </BrowserRouter>
  );
}
