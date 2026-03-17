import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import OfficeLocations from './OfficeLocations';
import ContactForm from './ContactForm';
import axiosInstance from '../../api/axiosInstance';
import Loader from '../ui/Loader';
import ErrorState from '../ui/ErrorState';

// Fallback images
import FallbackMapImage from '../../assets/contact/map.png';

const ContactUs = () => {
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchContactData();
  }, []);

  const fetchContactData = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get('/contact/public');
      setPageData(res.data);
    } catch (err) {
      console.error('Failed to fetch contact page:', err);
      setError(err.message || 'Failed to load contact page');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (error) return <ErrorState message={error} onRetry={fetchContactData} />;

  const mapImageSrc = pageData?.mapImageUrl || FallbackMapImage || 'https://picsum.photos/1920/600?random=10';

  return (
    <div className="w-full min-h-screen bg-white">

      {/* 1. Office Locations Section (with the overlapping layout) */}
      <OfficeLocations pageData={pageData} />

      {/* 2. Form Section (with the red background overlay) */}
      <ContactForm pageData={pageData} />

      {/* 3. Full-Width Map Image Section */}
      <section className="w-full bg-white  flex justify-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full relative overflow-hidden bg-gray-100 h-[40vh] md:h-[50vh] lg:h-[70vh] min-h-[300px]"
        >
          <motion.div
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            className="w-full h-full"
          >
            <img
              src={mapImageSrc}
              alt="Office Locations Map"
              className="w-full h-full object-fit"
            />
          </motion.div>
        </motion.div>
      </section>

    </div>
  );
};

export default ContactUs;