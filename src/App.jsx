// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { VendorAuthProvider } from "./context/VendorAuthContext";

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
import AboutUs from "./components/aboutus/AboutUs";

import VendorResetPasswordWrapper from "./components/vendor/VendorResetPasswordWrapper";
import VendorEmailVerified from "./components/vendor/VendorEmailVerified";
import ContactUs from "./components/contactus/ContactUs";
import MediaDetailView from "./components/media/MediaDetailView";

function App() {
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  return (
    <BrowserRouter>
      <VendorAuthProvider>
        <div className="bg-white w-full overflow-x-hidden">
          <Navbar />

          <main className="pt-16 sm:pt-20">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/aboutus" element={<AboutUs />} />
              <Route path="/journey" element={<JourneyPage />} />
              <Route path="/vision" element={<VisionPage />} />
              <Route path="/medias" element={<MediaEventsPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/vendor" element={<VendorPage />} />
              <Route path="/contactus" element={<ContactUs />} />
              <Route path="/media" element={<MediaDetailView />} />

              <Route path="/vendor/reset-password" element={<VendorResetPasswordWrapper />} />
              <Route path="/vendor/email-verified" element={<VendorEmailVerified />} />

              <Route path="/services" element={<HomePage />} />
              <Route path="/services/:id" element={<ServicePage />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </VendorAuthProvider>
    </BrowserRouter>
  );
}

export default App;