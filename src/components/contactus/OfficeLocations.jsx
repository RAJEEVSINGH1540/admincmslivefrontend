import React from 'react';
import { motion } from 'framer-motion';
import { useMediaQuery } from 'react-responsive';

// Fallback image
import FallbackOfficeImage from '../../assets/contact/officeimage.png';

export default function OfficeLocations({ pageData }) {
  // Define custom breakpoint as requested (468px)
  const isMobile = useMediaQuery({ maxWidth: 468 });

  // Use API data with fallback defaults
  const officeImage = pageData?.officeImageUrl || FallbackOfficeImage || 'https://picsum.photos/800/1200?random=1';
  const corporateTitle = pageData?.corporateOfficeTitle || 'Corporate Office';
  const corporateAddress = pageData?.corporateOfficeAddress || 'Way No.196, Jama Al Akbar Street, Building No.344, 1st Floor. (Near Oman LNG), Muscat, Sultanate of Oman';
  const mfgTitle = pageData?.manufacturingFacilityTitle || 'Manufacturing Facility';
  const mfgAddress = pageData?.manufacturingFacilityAddress || 'Road No 3, Plot No 255-258, 283-286 Nizwa Industrial Estate, Nizwa. Sultanate of Oman.';

  // Check if content is rich text (contains HTML tags)
  const isHtml = (str) => /<[^>]+>/.test(str);

  // Animation variants for the text cards to stagger smoothly
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.4
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: isMobile ? 0 : 50, y: isMobile ? 30 : 0 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    // Outer wrapper: Adds padding on mobile, removes it for the flush 100vh look on larger screens
    <div className={`w-full bg-white flex justify-center overflow-hidden pb-10 lg:pb-24 md:pb-16`}>

      {/* Inner container */}
      <div
        className={`relative w-[92%] max-w-[1325px]  ${isMobile ? 'flex flex-col items-center' : 'block'}`}
      >

        {/* Left Side: Image Container */}
        {/* On Mobile (<=468px): Takes 80% width. Aspect ratio ensures height shrinks as width shrinks. */}
        {/* On Larger (>468px): Takes 60-65% width and jumps to full 100vh height. */}
        <div
          className={`relative overflow-hidden  ${
            isMobile
              ? 'aspect-[4/3] w-full  '
              : 'w-[55%] sm:w-[60%] lg:w-[55%] h-[70vh] md:h-[100vh] min-h-[500px] max-h-[900px]'
          }`}
        >
          {/* Background Image with Zoom-Out Animation */}
          <motion.div
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            className="absolute inset-0 z-0"
          >
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${officeImage})`
              }}
            />
          </motion.div>
        </div>

        {/* Right Side: Two Separate Text Cards Container */}
        {/* On Mobile (<=468px): Stacks naturally below the image with 100% width. */}
        {/* On Larger (>468px): Absolutely positioned to overlap the image on the right side. */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className={`${
            isMobile
              ? 'w-full flex flex-col gap-6 mt-8 relative z-10'
              : 'absolute right-0 top-1/2 -translate-y-1/2 w-[60%] sm:w-[60%] md:w-[50%] lg:w-[50%] flex flex-col gap-8 z-10'
          } `}
        >

          {/* Card 1: Corporate Office */}
          <motion.div
            variants={itemVariants}
            className={`bg-white p-8 sm:p-10 md:p-12 lg:p-16 flex flex-col gap-3 ${
              isMobile ? 'shadow-md border border-gray-50 rounded-md' : 'shadow-lg md:shadow-none'
            }`}
          >
            <h2
              className="text-[#004369] font-medium tracking-wide uppercase"
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "clamp(20px, 3vw, 36px)"
              }}
            >
              {corporateTitle}
            </h2>
            {isHtml(corporateAddress) ? (
              <div
                className="text-[#222222] leading-relaxed font-medium"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "clamp(12px, 1.5vw, 16px)"
                }}
                dangerouslySetInnerHTML={{ __html: corporateAddress }}
              />
            ) : (
              <p
                className="text-[#222222] leading-relaxed font-medium"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "clamp(12px, 1.5vw, 16px)"
                }}
              >
                {corporateAddress}
              </p>
            )}
          </motion.div>

          {/* Card 2: Manufacturing Facility */}
          <motion.div
            variants={itemVariants}
            className={`bg-white p-8 sm:p-10 md:p-12 lg:p-16 flex flex-col gap-3 ${
              isMobile ? 'shadow-md border border-gray-50 rounded-md' : 'shadow-lg md:shadow-none'
            }`}
          >
            <h2
              className="text-[#004369] font-medium tracking-wide uppercase"
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "clamp(20px, 3vw, 36px)"
              }}
            >
              {mfgTitle}
            </h2>
            {isHtml(mfgAddress) ? (
              <div
                className="text-[#222222] leading-relaxed font-medium"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "clamp(12px, 1.5vw, 16px)"
                }}
                dangerouslySetInnerHTML={{ __html: mfgAddress }}
              />
            ) : (
              <p
                className="text-[#222222] leading-relaxed font-medium"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "clamp(12px, 1.5vw, 16px)"
                }}
              >
                {mfgAddress}
              </p>
            )}
          </motion.div>

        </motion.div>

      </div>
    </div>
  );
}