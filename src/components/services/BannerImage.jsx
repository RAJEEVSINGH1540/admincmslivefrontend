import React from 'react';
import { motion } from 'framer-motion';

export default function BannerImage({ imageUrl }) {
  return (
    // Outer wrapper with white background to create the left/right "white space"
    <div className="w-full bg-white flex justify-center ">
      
      {/* Inner container: 
          - Width matches HomeHero exactly (w-[92%] max-w-[1325px])
          - Height uses clamp: minimum 350px, flexible 50vw, maximum 90vh
      */}
      <div className="relative w-[92%] max-w-[1325px] overflow-hidden h-[clamp(450px,50vw,90vh)]">
        
        {/* Background Image with subtle Zoom-Out Animation */}
        <motion.div
          initial={{ scale: 1.15 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <div 
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${imageUrl || 'https://picsum.photos/1200/600?random=23'})` }} 
          />
        </motion.div>

      </div>
    </div>
  );
} 