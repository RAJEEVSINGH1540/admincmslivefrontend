import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

const resources = {
  en: {
    translation: {
      // ========== BRAND ==========
      brand: {
        name: "Colossal",
        tagline: "Industrial Solutions",
        logo: "C"
      },

      // ========== NAV ==========
      nav: {
        home: "Home",
        about: "About Us",
        services: "Services",
        projects: "Projects",
        contact: "Contact"
      },
      cta: {
        getQuote: "Get a Quote"
      },

      // ========== GALLERY ==========
      gallery: {
        title: "Photo Gallery",
        subtitle: "Explore our moments and memories",
        photos: "photos",
        noPhotos: "No photos in this category yet.",
        backToGallery: "Back"
      },

      // ========== CONTACT FORM ==========
      contactForm: {
        select: "Select...",
        send: "S E N D",
        sending: "SENDING...",
        successTitle: "Message Sent!",
        successMessage: "Thank you for reaching out. We'll get back to you shortly.",
        sendAnother: "Send another message",
        errorFallback: "Failed to send. Please try again."
      },

      // ========== LOCATIONS ==========
      locations: {
        getDirections: "GET DIRECTIONS",
        mapNotAvailable: "Map not available"
      },

      // ========== FOOTER ==========
      footer: {
        quickLinks: "Quick Links",
        services: "Services",
        contactUs: "Contact Us",
        description: "Delivering innovative industrial solutions with commitment to quality, safety, and excellence.",
        copyright: "\u00A9 {{year}} Colossal Industrial. All rights reserved.",
        privacy: "Privacy",
        terms: "Terms",
        sitemap: "Sitemap",
        links: {
          home: "Home",
          about: "About Us",
          services: "Services",
          projects: "Projects",
          contact: "Contact"
        },
        servicesList: {
          piping: "Process Piping",
          structural: "Structural Work",
          maintenance: "Maintenance",
          fabrication: "Fabrication",
          consulting: "Consulting"
        },
        address: "123 Industrial Ave, Business City",
        email: "info@colossal.com",
        phone: "+1 (555) 123-4567"
      },

      // ========== UI STATES ==========
      ui: {
        loading: "Loading page...",
        unableToLoad: "Unable to Load",
        tryAgain: "Try Again",
        noContent: "No content available."
      },

      // ========== LANGUAGE ==========
      language: {
        switch: "AR",
        switchFull: "العربية"
      }
    }
  },

  ar: {
    translation: {
      // ========== BRAND ==========
      brand: {
        name: "\u0643\u0648\u0644\u0648\u0633\u0627\u0644",
        tagline: "\u062D\u0644\u0648\u0644 \u0635\u0646\u0627\u0639\u064A\u0629",
        logo: "\u0643"
      },

      // ========== NAV ==========
      nav: {
        home: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",
        about: "\u0645\u0646 \u0646\u062D\u0646",
        services: "\u062E\u062F\u0645\u0627\u062A\u0646\u0627",
        projects: "\u0645\u0634\u0627\u0631\u064A\u0639\u0646\u0627",
        contact: "\u0627\u062A\u0635\u0644 \u0628\u0646\u0627"
      },
      cta: {
        getQuote: "\u0627\u062D\u0635\u0644 \u0639\u0644\u0649 \u0639\u0631\u0636 \u0633\u0639\u0631"
      },

      // ========== GALLERY ==========
      gallery: {
        title: "\u0645\u0639\u0631\u0636 \u0627\u0644\u0635\u0648\u0631",
        subtitle: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0644\u062D\u0638\u0627\u062A\u0646\u0627 \u0648\u0630\u0643\u0631\u064A\u0627\u062A\u0646\u0627",
        photos: "\u0635\u0648\u0631",
        noPhotos: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0635\u0648\u0631 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0642\u0633\u0645 \u0628\u0639\u062F.",
        backToGallery: "\u0631\u062C\u0648\u0639"
      },

      // ========== CONTACT FORM ==========
      contactForm: {
        select: "\u0627\u062E\u062A\u0631...",
        send: "\u0625 \u0631 \u0633 \u0627 \u0644",
        sending: "\u062C\u0627\u0631\u064A \u0627\u0644\u0625\u0631\u0633\u0627\u0644...",
        successTitle: "\u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0633\u0627\u0644\u0629!",
        successMessage: "\u0634\u0643\u0631\u0627\u064B \u0644\u062A\u0648\u0627\u0635\u0644\u0643. \u0633\u0646\u0639\u0648\u062F \u0625\u0644\u064A\u0643 \u0642\u0631\u064A\u0628\u0627\u064B.",
        sendAnother: "\u0625\u0631\u0633\u0627\u0644 \u0631\u0633\u0627\u0644\u0629 \u0623\u062E\u0631\u0649",
        errorFallback: "\u0641\u0634\u0644 \u0627\u0644\u0625\u0631\u0633\u0627\u0644. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649."
      },

      // ========== LOCATIONS ==========
      locations: {
        getDirections: "\u0627\u062D\u0635\u0644 \u0639\u0644\u0649 \u0627\u0644\u0627\u062A\u062C\u0627\u0647\u0627\u062A",
        mapNotAvailable: "\u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u063A\u064A\u0631 \u0645\u062A\u0648\u0641\u0631\u0629"
      },

      // ========== FOOTER ==========
      footer: {
        quickLinks: "\u0631\u0648\u0627\u0628\u0637 \u0633\u0631\u064A\u0639\u0629",
        services: "\u0627\u0644\u062E\u062F\u0645\u0627\u062A",
        contactUs: "\u0627\u062A\u0635\u0644 \u0628\u0646\u0627",
        description: "\u062A\u0642\u062F\u064A\u0645 \u062D\u0644\u0648\u0644 \u0635\u0646\u0627\u0639\u064A\u0629 \u0645\u0628\u062A\u0643\u0631\u0629 \u0645\u0639 \u0627\u0644\u0627\u0644\u062A\u0632\u0627\u0645 \u0628\u0627\u0644\u062C\u0648\u062F\u0629 \u0648\u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0648\u0627\u0644\u062A\u0645\u064A\u0632.",
        copyright: "\u00A9 {{year}} \u0643\u0648\u0644\u0648\u0633\u0627\u0644 \u0627\u0644\u0635\u0646\u0627\u0639\u064A\u0629. \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629.",
        privacy: "\u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629",
        terms: "\u0627\u0644\u0634\u0631\u0648\u0637",
        sitemap: "\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0645\u0648\u0642\u0639",
        links: {
          home: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",
          about: "\u0645\u0646 \u0646\u062D\u0646",
          services: "\u0627\u0644\u062E\u062F\u0645\u0627\u062A",
          projects: "\u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639",
          contact: "\u0627\u062A\u0635\u0644 \u0628\u0646\u0627"
        },
        servicesList: {
          piping: "\u0623\u0646\u0627\u0628\u064A\u0628 \u0627\u0644\u0639\u0645\u0644\u064A\u0627\u062A",
          structural: "\u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0647\u064A\u0643\u0644\u064A\u0629",
          maintenance: "\u0627\u0644\u0635\u064A\u0627\u0646\u0629",
          fabrication: "\u0627\u0644\u062A\u0635\u0646\u064A\u0639",
          consulting: "\u0627\u0644\u0627\u0633\u062A\u0634\u0627\u0631\u0627\u062A"
        },
        address: "123 \u0634\u0627\u0631\u0639 \u0627\u0644\u0635\u0646\u0627\u0639\u0629\u060C \u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0623\u0639\u0645\u0627\u0644",
        email: "info@colossal.com",
        phone: "+1 (555) 123-4567"
      },

      // ========== UI STATES ==========
      ui: {
        loading: "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629...",
        unableToLoad: "\u062A\u0639\u0630\u0631 \u0627\u0644\u062A\u062D\u0645\u064A\u0644",
        tryAgain: "\u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649",
        noContent: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u062D\u062A\u0648\u0649 \u0645\u062A\u0627\u062D."
      },

      // ========== LANGUAGE ==========
      language: {
        switch: "EN",
        switchFull: "English"
      }
    }
  }
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    supportedLngs: ['en', 'ar'],
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    }
  })

export default i18n