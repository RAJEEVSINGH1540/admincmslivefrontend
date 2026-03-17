import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar } from 'react-icons/fi';

// Placeholder images
import defaultBannerImageUrl from '../../assets/project/project1.png';
import defaultCardImageUrl from '../../assets/media/media1.png';

const MediaBannerOverlayCard = ({
  bannerImageUrl = defaultBannerImageUrl,
  cardImageUrl = defaultCardImageUrl,
  cardDate = '24 Feb 2026',
  cardDescription = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
}) => {
  
  const cardContainerVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { staggerChildren: 0.15, delay: 0.2, duration: 0.7, ease: 'easeOut' }
    }
  };

  const cardItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <section className="w-full flex justify-center bg-white">
      
      {/* CHANGED: Removed h-[95vh] and moved the fluid height to the style prop! */}
      <div 
        className="relative w-[92%] max-w-[1325px] overflow-hidden shadow-lg"
        style={{ 
          // Scales from 40vh on mobile, up to 95vh on large screens based on viewport width
          height: "clamp(50vh, 60vw, 95vh)" 
        }}
      >
        
        {/* 1. Background Banner Image */}
        <img
          src={bannerImageUrl}
          alt="Background Banner"
          className="absolute inset-0 w-full h-full object-cover z-0"
          loading="lazy"
        />

        {/* 2. Overlaid Floating Card */}
        <motion.div
          // Added max-h-[90%] and overflow-y-auto so the card gracefully handles 
          // shrinking screen heights without ever breaking out of the banner!
          className="absolute top-1/2 left-[4%] md:left-[6%] lg:left-[8%] -translate-y-1/2 bg-white shadow-2xl z-10 w-[60%] sm:w-[50%] md:w-[45%] lg:w-[32%] xl:w-[28%] p-[4%] md:p-6 max-h-[90%] overflow-y-auto scrollbar-hide"
          variants={cardContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }} 
        >
          
          {/* Card Image Area */}
          <motion.div variants={cardItemVariants} className="mb-4 md:mb-5">
            <div className="overflow-hidden bg-gray-50 aspect-auto md:aspect-[8/9]">
              <img
                src={cardImageUrl}
                alt="Card Media Thumbnail"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Metadata and Text Area */}
          <div className="space-y-[3%] md:space-y-3">
            
            {/* Calendar Date Row */}
            <motion.div 
              // CHANGED: Removed text-[clamp(...)] from className
              className="flex items-center gap-2 text-gray-500 font-medium"
              variants={cardItemVariants}
            >
              <FiCalendar className="text-[#555555]" />
              <span 
                style={{ 
                  fontFamily: "'Poppins', sans-serif",
                  // CHANGED: Clamp directly in style
                  fontSize: "clamp(12px, 1.5vw, 14px)"
                }}
              >
                {cardDate}
              </span>
            </motion.div>

            {/* Description Paragraph */}
            <motion.p 
              // CHANGED: Removed text-[clamp(...)] from className
              className="text-[#222222] font-normal leading-[1.8]"
              style={{ 
                fontFamily: "'Poppins', sans-serif",
                // CHANGED: Clamp directly in style
                fontSize: "clamp(10px, 1.1vw, 15px)"
              }}
              variants={cardItemVariants}
            >
              {cardDescription}
            </motion.p>
            
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default MediaBannerOverlayCard;