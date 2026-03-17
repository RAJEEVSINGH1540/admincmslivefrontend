import React from 'react';
import { motion } from 'framer-motion';

import Vertical1 from '../../assets/team1.jpg';
import Vertical2 from '../../assets/coatingwork.jpg'; 
import Vertical3 from '../../assets/pipework.jpg'; 

export default function BusinessVerticals({ data }) {
  const title = data?.title || "We are actively involved in three main business verticals, namely";

  const verticalImages = [
    { id: 1, src: data?.image1Url || Vertical1, alt: data?.image1Alt || "Heavy Machinery and Team" },
    { id: 2, src: data?.image2Url || Vertical2, alt: data?.image2Alt || "Worker applying coating" },
    { id: 3, src: data?.image3Url || Vertical3, alt: data?.image3Alt || "Large Pipe Installation" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  return (
    <section className="w-full bg-white py-16 md:py-16">
      {/* Container width strictly matching your previous components */}
      <div className="w-[85%] md:w-[82%] lg:w-[82%] mx-auto flex flex-col items-center">
        
        {/* HEADING */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-black text-center font-serif leading-snug tracking-wide mb-12 md:mb-16"
          style={{ 
            fontSize: "clamp(26px, 3.5vw, 40px)",
            maxWidth: "800px" 
          }}
        >
          {title}
        </motion.h2>

        {/* IMAGE GRID */}
        <motion.div 
          className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {verticalImages.map((image) => (
            <motion.div 
              key={image.id}
              variants={itemVariants}
              className="w-full overflow-hidden aspect-[4/3] sm:aspect-[3/4] bg-gray-100"
            >
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
                src={image.src || `https://picsum.photos/600/800?random=${image.id}`} 
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}