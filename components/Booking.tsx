import React from 'react';
import { motion } from 'framer-motion';
import { SectionId } from '../types';

export const Booking: React.FC = () => {
  return (
    <section id={SectionId.BOOKING} className="py-24 2xl:py-40 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 2xl:mb-24"
        >
          <h2 className="text-6xl md:text-8xl 2xl:text-9xl font-sans font-bold text-brand-dark tracking-tight">
            Book a Call
          </h2>
        </motion.div>

        {/* Cal.com Embed Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-[10px] shadow-sm border border-black/5 overflow-hidden min-h-[600px] 2xl:min-h-[900px] w-full relative"
        >
          <iframe
            src="https://cal.com/noah-haile/30min?embed=true"
            title="Book a call with ClickedTools"
            width="100%"
            height="700px"
            frameBorder="0"
            className="w-full h-[700px] 2xl:h-[1000px]"
          ></iframe>
          
          {/* Custom loader */}
          <div className="absolute inset-0 flex items-center justify-center -z-10 bg-white">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 2xl:w-20 2xl:h-20 border-4 2xl:border-8 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="text-brand-dark 2xl:text-2xl font-sans font-bold">Loading Calendar...</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};