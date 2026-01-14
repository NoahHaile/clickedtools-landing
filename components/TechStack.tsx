import React from 'react';
import { motion, Variants } from 'framer-motion';
import { SectionId } from '../types';
import { TECH_STACK } from '../constants';

export const TechStack: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id={SectionId.TECH} className="py-16 md:py-24 2xl:py-40 px-4 sm:px-6 lg:px-8" aria-labelledby="tech-stack-heading">
      <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto">
        <motion.h2 
          id="tech-stack-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-7xl 2xl:text-9xl font-sans font-bold text-brand-dark mb-12 md:mb-20 2xl:mb-32 leading-tight"
        >
          Our Tech Stacks
        </motion.h2>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-x-3 md:gap-x-[8px] 2xl:gap-x-12 gap-y-10 md:gap-y-16 2xl:gap-y-32"
        >
          {TECH_STACK.map((tech, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className="flex flex-col items-start"
            >
              <div className="mb-3 md:mb-6 2xl:mb-10 transform scale-75 md:scale-100 2xl:scale-150 origin-left" aria-hidden="true">
                {tech.icon}
              </div>
              <h3 className="text-lg md:text-2xl 2xl:text-5xl font-sans font-bold text-brand-dark mb-1 md:mb-4 2xl:mb-8 leading-tight">
                {tech.name}
              </h3>
              <p className="text-brand-dark text-xs md:text-lg 2xl:text-3xl font-sans leading-relaxed font-medium">
                {tech.reason}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};