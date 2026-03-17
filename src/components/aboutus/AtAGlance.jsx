import React from 'react';
import { motion } from 'framer-motion';

import WorkersImage from '../../assets/team1.jpg';

export default function AtAGlance({ data }) {
  const title = data?.title || 'Colosol At A GLANCE';
  const description = data?.description || 'Building the infrastructure of tomorrow with the precision of today.';
  const imageUrl = data?.imageUrl || WorkersImage;

  return (
    <section className="w-full bg-white  flex justify-center overflow-hidden">
      
      {/* Container */}
      <div className="w-[92%] max-w-[1325px] flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16 lg:gap-24">
        
        {/* Left Side: Image Container */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full md:w-[55%] lg:w-[60%]"
        >
          <div className="w-full overflow-hidden aspect-[4/2.5]">
            <motion.img 
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5 }}
              src={imageUrl} 
              alt="Colosol Team At Work" 
              className="w-full h-full object-cover brightness-125"
            />
          </div>
        </motion.div>

        {/* Right Side: Text Container */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="w-full md:w-[45%] lg:w-[40%] flex flex-col gap-4 md:gap-6"
        >
          <h2 
            className="text-black font-medium tracking-wide"
            style={{ 
              fontFamily: "'Poppins', sans-serif", 
              fontSize: "clamp(22px, 2.5vw, 36px)", 
              lineHeight: "1.2"
            }}
          >
            {title}
          </h2>
          
          <p 
            className="text-[#333333] font-light leading-relaxed"
            style={{ 
              fontFamily: "'Poppins', sans-serif", 
              fontSize: "clamp(14px, 1.2vw, 18px)" 
            }}
          >
            {description}
          </p>
        </motion.div>

      </div>
    </section>
  );
}
