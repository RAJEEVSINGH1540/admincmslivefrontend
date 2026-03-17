import React from 'react';
import { motion } from 'framer-motion';

import { FiCalendar, FiCornerUpRight } from 'react-icons/fi';

// Fallback data in case props aren't passed
const defaultParagraphs = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
];

const defaultOtherNews = [
  {
    id: 1,
    title: "Heading Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do",
    date: "24 Feb 2026",
  },
  {
    id: 2,
    title: "Eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    date: "24 Feb 2026",
  },
  {
    id: 3,
    title: "Heading Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do",
    date: "24 Feb 2026",
  },
  {
    id: 4,
    title: "Eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    date: "24 Feb 2026",
  }
];

const MediaArticleContent = ({
  articleTitle = "Heading Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  paragraphs = defaultParagraphs,
  contentImageUrl = "https://picsum.photos/1000/500?random=1",
  imageBelowParagraphs = defaultParagraphs,
  articleDate = "24 Feb 2026",
  otherNews = defaultOtherNews,
  onOtherNewsClick,
}) => {

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, y: 0, 
      transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.1 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const handleNewsClick = (newsItem) => {
    if (onOtherNewsClick && newsItem.id) {
      onOtherNewsClick(newsItem.id);
    }
  };

  return (
    <section className="w-full flex justify-center bg-white py-12 md:py-24 mt-8">
      
      {/* Container strictly matches the banner.
        Added mx-auto to ensure centering, and justify-between to push the columns apart. 
      */}
      <div className="w-[92%] max-w-[1325px] mx-auto flex flex-col lg:flex-row justify-between gap-12 lg:gap-30">
        
        {/* =========================================
            LEFT COLUMN: MAIN ARTICLE CONTENT
            ========================================= */}
        <motion.div 
          // CHANGED: ml-[4%] md:ml-[6%] lg:ml-[8%] perfectly aligns the start of this text 
          // with the left-[8%] offset of the floating card in the Banner component!
          // Adjusted width to 58% to balance the new margins.
          className="w-full  md:mx-auto lg:w-[74%]   md:pl-[4%] lg:pl-[5%]"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Main Article Title */}
          <motion.h1 
            variants={itemVariants}
            className="text-black font-normal text-justify mb-8 leading-[1.3]"
            style={{ 
              fontFamily: "'Poppins', sans-serif",
              fontSize: "clamp(24px, 1.8vw, 34px)"
            }}
          >
            {articleTitle}
          </motion.h1>

          {/* Main Article Paragraphs */}
          <motion.div variants={itemVariants}>
            {paragraphs.map((para, index) => (
              <p 
                key={index}
                className="text-[#333333] font-light mb-6 last:mb-0 text-justify  leading-[1.9]"
                style={{ 
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "clamp(15px, 1.2vw, 16px)"
                }}
              >
                {para}
              </p>
            ))}
          </motion.div>
          {/* ADDED: Main Article Image (Exactly like the screenshot) */}
          {contentImageUrl && (
            <motion.div 
              variants={itemVariants} 
              className="w-full mb-8 overflow-hidden bg-gray-50 mt-4 md:mt-6 lg:mt-8  aspect-video md:aspect-[16/9]"
            >
              <img 
                src={contentImageUrl} 
                alt="Article Content" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>
          )}

          {/* Main Article Paragraphs */}
          <motion.div variants={itemVariants}>
            {imageBelowParagraphs.map((para, index) => (
              <p 
                key={index}
                className="text-[#333333] font-light mb-6 last:mb-0 text-justify  leading-[1.9]"
                style={{ 
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "clamp(15px, 1.2vw, 16px)"
                }}
              >
                {para}
              </p>
            ))}
          </motion.div>
          {/* =========================================
              ADDED: ARTICLE FOOTER (DATE & SHARE)
              ========================================= */}
          <motion.div 
            variants={itemVariants}
            // mt-8 adds space above it, border-t creates the line, pt-6 adds space below the line
            // justify-between pushes Date to the left and Share to the right!
            className="w-full mt-8 md:mt-12 pt-5 md:pt-6 border-t border-gray-200 flex justify-between items-center"
          >
            {/* Left Side: Calendar and Date */}
            <div className="flex items-center gap-2 text-[#555555]">
              <FiCalendar className="text-lg md:text-xl" />
              <span 
                className="font-light" 
                style={{ 
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "clamp(14px, 1.2vw, 16px)"
                }}
              >
                {articleDate}
              </span>
            </div>

            {/* Right Side: Share Button */}
            <button className="group flex items-center gap-2 text-black hover:text-[#DE3143] transition-colors duration-300">
              <span 
                className="font-normal" 
                style={{ 
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "clamp(15px, 1.2vw, 17px)"
                }}
              >
                Share
              </span>
              {/* Using FiCornerUpRight for the exact swooping arrow from your screenshot */}
              <FiCornerUpRight className="text-lg md:text-xl transform group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </motion.div>
        
        </motion.div>

        {/* =========================================
            RIGHT COLUMN: OTHER NEWS SIDEBAR
            ========================================= */}
        <motion.div 
          // CHANGED: Reduced from lg:w-[35%] down to lg:w-[26%] 
          // This makes the right side notably narrower, matching your screenshot!
          className="w-full lg:w-[26%]"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Sidebar Heading with Black Underline */}
          <motion.div variants={itemVariants} className="mb-8">
            <h2 
              className="text-black font-normal text-[28px] mb-4"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Other News
            </h2>
            <div className="w-full h-[2px] bg-black"></div>
          </motion.div>

          {/* Other News List */}
          <div className="flex flex-col">
            {otherNews.map((newsItem, index) => (
              <motion.div 
                key={newsItem.id || index}
                variants={itemVariants}
                onClick={() => handleNewsClick(newsItem)}
                className="group cursor-pointer py-6 border-b border-gray-200 last:border-b-0 first:pt-0"
              >
                {/* News Title */}
                <h3 
                  className="text-[#222222] font-normal leading-[1.6] mb-3 transition-colors duration-300 group-hover:text-[#DE3143]"
                  style={{ 
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: "clamp(16px, 1.5vw, 18px)"
                  }}
                >
                  {newsItem.title}
                </h3>

                {/* News Date */}
                <div className="flex items-center gap-2 text-gray-500 font-light text-[14px]">
                  <FiCalendar className="text-gray-400 group-hover:text-[#DE3143] transition-colors duration-300" />
                  <span style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {newsItem.date}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default MediaArticleContent;