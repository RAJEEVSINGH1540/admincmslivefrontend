import React from 'react';
import { motion } from 'framer-motion';

const ServiceContent = ({ 
  title, 
  paragraphs,
  paraLetterSpacing = "tracking-wide",
  paraLineSpacing = "leading-[1.9]",
  paraTextSize = "clamp(10px, 1.5vw, 14px)"
}) => {
  // Animation variants for smooth fade-in
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  // Fallback if no data is passed
  if (!title || !paragraphs) return null;

  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="w-[85%] md:w-[82%] lg:w-[82%] mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* TITLE */}
          <motion.h1 
            variants={itemVariants}
            className="text-black font-medium mb-8"
            style={{ 
              fontFamily: "'Poppins', sans-serif", 
              fontSize: "clamp(28px, 4vw, 42px)",
              lineHeight: "1.2"
            }}
          >
            {title}
          </motion.h1>

          {/* PARAGRAPHS */}
          <div className="flex flex-col gap-8">
            {paragraphs.map((text, index) => (
              <motion.p 
                key={index}
                variants={itemVariants}
                // Injecting the line spacing and letter spacing props dynamically here
                className={`text-[#222222] font-normal ${paraLineSpacing} ${paraLetterSpacing} text-justify md:text-left`}
                style={{ 
                  fontFamily: "'Poppins', sans-serif",
                  // Injecting the custom text size prop here
                  fontSize: paraTextSize
                }}
              >
                {text}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceContent;