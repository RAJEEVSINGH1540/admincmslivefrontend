// src/App.jsx (Public Website)
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import AboutPage from './components/about/AboutPage'
import GalleryPage from './components/gallery/GalleryPage'
import ContactPage from './components/contact/ContactPage'
import HomePage from './components/home/HomePage'
import VendorPage from './components/vendor/VendorPage'
import VisionPage from './components/vision/VisionPage'
import MediaEventsPage from './components/mediaEvents/MediaEventsPage'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-16 sm:pt-20">
        <HomePage />
        <AboutPage />
        <VisionPage />
        <MediaEventsPage />
        <GalleryPage />
        <ContactPage />
        <VendorPage />
      </main>
      <Footer />
    </div>
  )
}

export default App