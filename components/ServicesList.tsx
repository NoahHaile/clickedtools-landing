import React from 'react';
import { motion } from 'framer-motion';
import { SectionId } from '../types';
import { SERVICES } from '../constants';
import { Button } from './ui/Button';

interface ServicesListProps {
  onGetAudit: () => void;
}

export const ServicesList: React.FC<ServicesListProps> = ({ onGetAudit }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section id={SectionId.SERVICES} className="py-24 2xl:py-40 px-4 sm:px-6 lg:px-8" aria-labelledby="services-heading">
      <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 2xl:mb-24"
        >
          <p className="text-lg 2xl:text-2xl font-medium font-sans text-brand-dark mb-2">Our Services</p>
          <h2 id="services-heading" className="text-4xl md:text-6xl 2xl:text-8xl font-sans font-bold text-brand-dark max-w-4xl 2xl:max-w-7xl leading-[1.1]">
            We don't just patch holes; <br className="hidden md:block" /> we rebuild the engine.
          </h2>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-[8px]"
        >
          {SERVICES.map((service, index) => {
            const desktopSpan = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <ServiceCard 
                key={index} 
                title={service.title} 
                description={service.solution} 
                className={desktopSpan}
              />
            );
          })}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 2xl:mt-20"
        >
          <Button 
            bgColor="bg-brand-accent-yellow" 
            iconBgColor="bg-white"
            onClick={onGetAudit}
            aria-label="Request a free AI automation audit"
          >
            Get a Free Audit
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

interface ServiceCardProps {
  title: string;
  description: string;
  className?: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, className = '' }) => (
  <motion.div 
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    }}
    className={`bg-white rounded-[10px] p-8 md:p-10 2xl:p-16 h-full flex flex-col justify-start border border-black/5 cursor-default ${className}`}
  >
    <h3 className="text-2xl md:text-3xl 2xl:text-5xl font-sans font-bold text-brand-dark mb-4 2xl:mb-8">{title}</h3>
    <p className="text-brand-dark text-lg 2xl:text-2xl font-sans leading-relaxed max-w-md 2xl:max-w-xl">
      {description}
    </p>
  </motion.div>
);