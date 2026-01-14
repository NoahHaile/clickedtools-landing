import React from 'react';
import { motion } from 'framer-motion';
import { SectionId } from '../types';
import { Button } from './ui/Button';

interface VideoHookProps {
  onGetChecklist: () => void;
}

export const VideoHook: React.FC<VideoHookProps> = ({ onGetChecklist }) => {
  return (
    <motion.section 
      id={SectionId.VSL} 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="py-24 2xl:py-40 px-4 sm:px-6 lg:px-8 flex flex-col items-center bg-brand-beige"
      aria-labelledby="vsl-heading"
    >
      <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto w-full">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative aspect-video rounded-[20px] overflow-hidden border border-black/5 bg-slate-200 mb-16 2xl:mb-24 shadow-2xl"
        >
          <iframe 
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/AOnHmutZYgw" 
            title="ClickedTools AI Automation Strategy Guide"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowFullScreen
          ></iframe>
        </motion.div>

        <div className="text-center max-w-3xl 2xl:max-w-5xl mx-auto flex flex-col items-center">
          <motion.h2 
            id="vsl-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-3xl md:text-4xl 2xl:text-7xl font-sans font-bold text-brand-dark mb-10 2xl:mb-16 leading-[1.2] tracking-tight"
          >
            A 3-Minute Guide to What You Should Automate First
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg md:text-xl 2xl:text-3xl text-brand-muted mb-12 font-medium max-w-2xl"
          >
            Stop guessing and start building. This guide outlines high-impact areas where AI and n8n can save you 20+ hours every single week.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <Button 
              onClick={onGetChecklist}
              bgColor="bg-brand-accent-salmon"
              iconBgColor="bg-white"
              textColor="text-white"
              iconColor="text-brand-accent-salmon"
              aria-label="Get the free automation resource"
            >
              Get the free resource
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};