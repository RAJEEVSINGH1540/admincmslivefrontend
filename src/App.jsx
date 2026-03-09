// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import HomePage from "./components/home/HomePage";
import AboutPage from "./components/about/AboutPage";
import GalleryPage from "./components/gallery/GalleryPage";
import ContactPage from "./components/contact/ContactPage";
import VendorPage from "./components/vendor/VendorPage";
import VisionPage from "./components/vision/VisionPage";
import JourneyPage from "./components/journey/JourneyPage";
import MediaEventsPage from "./components/mediaEvents/MediaEventsPage";
import ServicePage from "./components/services/ServicePage";

function App() {
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  return (
    <BrowserRouter>
      <div className="bg-white w-full overflow-x-hidden">
        <Navbar />

        <main className="pt-16 sm:pt-20">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/journey" element={<JourneyPage />} />
            <Route path="/vision" element={<VisionPage />} />
            <Route path="/media" element={<MediaEventsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/vendor" element={<VendorPage />} />

            {/* Dynamic Service Page */}
            <Route path="/services" element={<HomePage />} />
            <Route path="/services/:id" element={<ServicePage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;