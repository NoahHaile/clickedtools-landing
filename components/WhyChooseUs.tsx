import React from 'react';
import { motion, Variants } from 'framer-motion';
import { SectionId } from '../types';
import { Globe, Wallet, Triangle } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section 
      id={SectionId.PRICING} 
      className="py-20 md:py-24 2xl:py-40 px-4 sm:px-6 lg:px-8" 
      aria-labelledby="why-us-heading"
    >
      <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 md:mb-16 2xl:mb-24"
        >
          <h2 id="why-us-heading" className="text-4xl md:text-[80px] 2xl:text-[120px] 3xl:text-[150px] font-sans font-bold text-brand-dark leading-[1.1] md:leading-[1] tracking-tighter">
            Why Choose<br />
            ClickedTools.com?
          </h2>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-3 mt-12 2xl:mt-20"
        >
          {/* Card 1: The Process */}
          <motion.div variants={cardVariants} className="bg-brand-secondary p-8 md:p-10 2xl:p-16 rounded-[12px] flex flex-col min-h-[450px] md:min-h-[500px] 2xl:min-h-[700px] text-white group">
            <div className="mb-8 2xl:mb-12">
              <div className="w-12 h-12 md:w-14 md:h-14 2xl:w-24 2xl:h-24 bg-white rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                <Globe className="w-6 h-6 md:w-7 md:h-7 2xl:w-12 2xl:h-12 text-brand-secondary" aria-hidden="true" />
              </div>
            </div>
            <h3 className="text-3xl md:text-4xl 2xl:text-6xl font-sans font-bold mb-6 md:mb-auto">The Process</h3>
            <div className="mt-auto md:mt-8">
              <p className="text-lg md:text-xl 2xl:text-3xl font-medium font-sans leading-relaxed">
                <span className="underline decoration-white/30 decoration-2 underline-offset-4 font-bold italic">I don't guess; I document.</span> We use a documentation-first approach where every requirement is tracked to ensure zero misalignment.
              </p>
            </div>
          </motion.div>

          {/* Card 2: The Investment */}
          <motion.div variants={cardVariants} className="bg-brand-accent-leaf p-8 md:p-10 2xl:p-16 rounded-[12px] flex flex-col min-h-[450px] md:min-h-[500px] 2xl:min-h-[700px] text-white group">
            <div className="mb-8 2xl:mb-12">
              <div className="w-12 h-12 md:w-14 md:h-14 2xl:w-24 2xl:h-24 bg-white rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                <Wallet className="w-6 h-6 md:w-7 md:h-7 2xl:w-12 2xl:h-12 text-brand-accent-leaf" aria-hidden="true" />
              </div>
            </div>
            <h3 className="text-3xl md:text-4xl 2xl:text-6xl font-sans font-bold mb-6 md:mb-auto">The Investment</h3>
            <div className="mt-auto md:mt-8 space-y-6 2xl:space-y-12">
              <p className="text-lg md:text-xl 2xl:text-2xl font-medium font-sans leading-snug">
                <span className="font-bold opacity-80 text-sm md:text-base block mb-2">Build Phase</span>
                Projects typically range <span className="underline decoration-white/30 decoration-2 underline-offset-4 font-bold italic">$2,000 – $5,000</span>.
              </p>
              <p className="text-lg md:text-xl 2xl:text-2xl font-medium font-sans leading-snug">
                <span className="font-bold opacity-80 text-sm md:text-base block mb-2">Ongoing Support (Optional)</span>
                <span className="underline decoration-white/30 decoration-2 underline-offset-4 font-bold italic">$750/month</span> retainer to maintain and scale.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Risk Free Guarantee */}
          <motion.div variants={cardVariants} className="bg-brand-accent-salmon p-8 md:p-10 2xl:p-16 rounded-[12px] flex flex-col min-h-[450px] md:min-h-[500px] 2xl:min-h-[700px] text-white group">
            <div className="mb-8 2xl:mb-12">
              <div className="w-12 h-12 md:w-14 md:h-14 2xl:w-24 2xl:h-24 bg-white rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                <Triangle className="w-6 h-6 md:w-7 md:h-7 2xl:w-12 2xl:h-12 text-brand-accent-salmon" aria-hidden="true" />
              </div>
            </div>
            <h3 className="text-3xl md:text-4xl 2xl:text-6xl font-sans font-bold mb-6 md:mb-auto">Risk Free</h3>
            <div className="mt-auto md:mt-8">
              <p className="text-lg md:text-xl 2xl:text-3xl font-medium font-sans leading-relaxed">
                If the project doesn't deliver on agreed expectations, <span className="underline decoration-white/30 decoration-2 underline-offset-4 font-bold">you don't pay.</span> Period.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};