import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';

interface HeroProps {
  onGetChecklist: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetChecklist }) => {
  return (
    <div className="relative min-h-screen bg-brand-primary flex flex-col items-center justify-center overflow-hidden pt-20 2xl:pt-32">
      {/* Landscape Base Layer */}
      <div className="absolute bottom-0 left-0 w-full h-[30%] z-0 pointer-events-none">
        <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full h-full" preserveAspectRatio="none">
          <path fill="var(--tw-color-brand-landscape-1)" d="M0,160L80,176C160,192,320,224,480,218.7C640,213,800,171,960,160C1120,149,1280,171,1360,181.3L1440,192V320H0Z" style={{ fill: '#7CBF52' }}></path>
          <path fill="var(--tw-color-brand-landscape-2)" d="M0,224L60,213.3C120,203,240,181,360,186.7C480,192,600,224,720,224C840,224,960,192,1080,186.7C1200,181,1320,203,1380,213.3L1440,224V320H0Z" style={{ fill: '#67A641' }}></path>
          <path fill="var(--tw-color-brand-landscape-3)" d="M0,256L120,266.7C240,277,480,299,720,293.3C960,288,1200,256,1320,240L1440,224V320H0Z" style={{ fill: '#548C34' }}></path>
        </svg>

        {/* Flowers */}
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="absolute bottom-[5%] left-[5%]"
        >
          <div className="animate-bounce" style={{ animationDuration: '3s' }}>
            <Flower color="#C491F7" />
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-[10%] left-[20%]"
        >
          <div className="animate-bounce" style={{ animationDuration: '4s' }}>
            <Flower color="#F9E03D" />
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-[8%] right-[25%]"
        >
          <div className="animate-bounce" style={{ animationDuration: '3.5s' }}>
            <Flower color="#FF705D" />
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4, duration: 0.5 }}
          className="absolute bottom-[12%] right-[5%]"
        >
          <div className="animate-bounce" style={{ animationDuration: '4.5s' }}>
            <Flower color="#F9E03D" />
          </div>
        </motion.div>
      </div>

      {/* Main Content - Centered */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 text-center max-w-full lg:max-w-7xl 2xl:max-w-[1600px] px-4 md:px-6 flex flex-col items-center"
      >
        <div className="relative inline-block text-center w-full">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-[110px] xl:text-[130px] 2xl:text-[160px] 3xl:text-[200px] font-bricolage font-[900] text-brand-dark leading-[1.1] md:leading-[0.85] tracking-tight mb-4 md:mb-6 2xl:mb-8 break-words"
          >
            <span className="md:whitespace-nowrap">
              <span className="block md:inline">Don't</span>{' '}
              <span className="block md:inline">Contemplate</span>
            </span>
            <span className="block relative inline-block">
              Automate
              {/* Correctly scoped Underline */}
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.8, duration: 0.8, ease: "easeInOut" }}
                className="absolute -bottom-2 md:-bottom-4 left-0 h-2 md:h-6 overflow-hidden pointer-events-none"
              >
                 <svg viewBox="0 0 300 20" fill="none" preserveAspectRatio="none" className="w-full h-full">
                    <path d="M5 15C50 15 100 5 150 5C200 5 250 15 295 15" stroke="#F9E03D" strokeWidth="10" strokeLinecap="round" />
                 </svg>
              </motion.div>
            </span>
          </motion.h1>
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-brand-dark text-base md:text-xl 2xl:text-3xl font-medium font-sans max-w-2xl 2xl:max-w-4xl mx-auto mt-4 md:mt-6 mb-10 2xl:mt-10 2xl:mb-16 leading-relaxed px-2"
        >
          We build fast, reliable workflows using n8n. Start here to check if your process is ready for automation.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex flex-col items-center gap-6 2xl:gap-10 w-full"
        >
          <Button onClick={onGetChecklist}>
            Get the Automation Checklist
          </Button>

          <a 
            href="https://www.upwork.com/freelancers/noahhaile" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-dark font-normal font-sans text-sm md:text-lg 2xl:text-2xl underline underline-offset-4 hover:opacity-70 transition-opacity"
          >
            30+ Successful Projects Delivered.
          </a>
        </motion.div>
      </motion.div>
    </div>
  );
};

const Flower = ({ color }: { color: string }) => (
  <svg width="40" height="70" viewBox="0 0 60 100" fill="none" className="2xl:scale-150">
    <path d="M30 40C30 60 30 80 30 100" stroke="#548C34" strokeWidth="3" />
    <path d="M30 70C20 70 15 80 15 80" stroke="#548C34" strokeWidth="2" />
    <path d="M30 60C40 60 45 50 45 50" stroke="#548C34" strokeWidth="2" />
    <circle cx="30" cy="30" r="10" fill={color} />
    <circle cx="20" cy="25" r="8" fill={color} opacity="0.8" />
    <circle cx="40" cy="25" r="8" fill={color} opacity="0.8" />
    <circle cx="25" cy="40" r="8" fill={color} opacity="0.8" />
    <circle cx="35" cy="40" r="8" fill={color} opacity="0.8" />
    <circle cx="30" cy="30" r="4" fill="var(--tw-color-brand-dark)" style={{ fill: '#2C2E2A' }} />
  </svg>
);