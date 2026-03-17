import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, AlertCircle } from 'lucide-react';

const VendorProfileCard = ({ 
  vendorData = {}, 
  onLogout = () => console.log("Logout clicked") 
}) => {
  
  // Destructure data, using a nested 'details' array for the grid items
  const {
    name = "Abdul",
    email = "abdul@gmail.com",
    isVerified = true,
    // Default nested data array for the grid
    details = [
      { label: "Organisation", value: "Pitech Labs" },
      { label: "Designation", value: "ASE" },
      { label: "Phone", value: "9911017123" },
      { label: "Licence Number", value: "COL123-1234" }
    ]
  } = vendorData;

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <div 
      className=" min-h-screen w-full py-8 md:py-12 lg:py-16"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <motion.div 
        className="mx-auto  w-[92%] max-w-[1325px] bg-white overflow-hidden flex flex-col border border-gray-200 h-fit"
        variants={cardVariants}
        initial="hidden"
        animate="visible"
      >
        {/* TOP SECTION: Gradient Header */}
        <div className="bg-gradient-to-r from-[#240000] via-[#8b0000] to-[#1a0000] px-[clamp(1.5rem,5vw,4rem)] py-[clamp(3rem,6vw,4rem)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div className="text-white space-y-1">
            <h1 className="text-[clamp(1.5rem,3vw,2.25rem)] font-medium tracking-wide">
              Welcome, {name}
            </h1>
            <p className="text-gray-300 text-[clamp(0.875rem,1.2vw,1rem)] font-light">
              {email}
            </p>
          </div>
          
          <button 
            onClick={onLogout}
            className="border border-white text-white px-[clamp(1.5rem,3vw,2.5rem)] py-[clamp(0.75rem,1.5vw,1rem)] text-[clamp(0.7rem,0.9vw,0.875rem)] font-bold tracking-[0.15em] uppercase rounded hover:bg-white hover:text-[#8b0000] transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#8b0000]"
          >
            Logout
          </button>
        </div>

        {/* BOTTOM SECTION: Details Area */}
        <div className="px-[clamp(1.5rem,5vw,4rem)] py-[clamp(2.5rem,5vw,4rem)] bg-white">
          
          {/* Verified Badge */}
          <motion.div variants={itemVariants} className="flex items-center gap-[clamp(0.5rem,1vw,1rem)] mb-[clamp(1.5rem,4vw,2.5rem)]">
            {isVerified ? (
              <>
                <BadgeCheck className="text-[#00e676]" fill="#00e676" stroke="white" size={28} />
                <span className="font-bold tracking-[0.1em] uppercase text-[clamp(0.875rem,1.2vw,1rem)] text-black">
                  Verified Vendor
                </span>
              </>
            ) : (
              <>
                <AlertCircle className="text-amber-500" size={28} />
                <span className="font-bold tracking-[0.1em] uppercase text-[clamp(0.875rem,1.2vw,1rem)] text-amber-600">
                  Verification Pending
                </span>
              </>
            )}
          </motion.div>

          <motion.hr variants={itemVariants} className="border-gray-200 mb-[clamp(2rem,5vw,3.5rem)]" />

          {/* Details Grid: Now dynamically loops over the 'details' array */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-[clamp(1.5rem,4vw,2.5rem)] gap-x-[clamp(1.5rem,4vw,3rem)]">
            {details.map((item, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants} 
                className="flex flex-col gap-[clamp(0.25rem,1vw,0.5rem)]"
              >
                {/* Changed font-medium to font-normal */}
                <span className="text-[clamp(0.85rem,1.1vw,0.95rem)] font-normal text-gray-900">
                  {item.label}
                </span>
                <span className="text-[clamp(0.875rem,1vw,.8rem)] text-gray-500">
                  {item.value}
                </span>
              </motion.div>
            ))}
          </div>
          
        </div>
      </motion.div>
    </div>
  );
};

export default VendorProfileCard;