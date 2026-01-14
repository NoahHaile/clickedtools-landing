import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../constants';
import { Button } from './ui/Button';

interface FAQProps {
  onAskAnything: () => void;
}

export const FAQ: React.FC<FAQProps> = ({ onAskAnything }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 2xl:py-40 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 2xl:gap-32 items-start">
        {/* Left Column */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-xl 2xl:max-w-2xl"
        >
          <h2 className="text-6xl md:text-8xl 2xl:text-9xl font-sans font-bold text-brand-dark mb-12 2xl:mb-20 tracking-tight leading-tight">
            Still Confused?
          </h2>
          <p className="text-xl md:text-2xl 2xl:text-4xl font-sans font-medium text-brand-dark mb-12 2xl:mb-20 leading-snug">
            We get it. AI sounds like a sci-fi movie. But we're the real deal, making your work life less of a drag.
          </p>
          
          <Button 
            bgColor="bg-brand-accent-purple" 
            iconBgColor="bg-white"
            onClick={onAskAnything}
          >
            Ask Us Anything
          </Button>
        </motion.div>

        {/* Right Column: FAQ Accordion */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-[8px] 2xl:space-y-4"
        >
          {FAQS.map((faq, index) => (
            <FaqItem 
              key={index} 
              question={faq.question} 
              answer={faq.answer} 
              isOpen={openIndex === index} 
              onClick={() => toggleFaq(index)} 
            />
          ))}
          <FaqItem 
            question="How much does it cost?" 
            answer="Depends on how much drudgery you want to eliminate. Let's chat and we'll give you a quote that won't make you cry." 
            isOpen={openIndex === 99} 
            onClick={() => toggleFaq(99)} 
          />
        </motion.div>
      </div>
    </section>
  );
};

interface FaqItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FaqItem: React.FC<FaqItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="bg-white rounded-[10px] overflow-hidden border border-black/5">
      <button 
        onClick={onClick}
        className="w-full px-8 py-6 2xl:px-12 2xl:py-10 flex justify-between items-center text-left hover:bg-slate-50 transition-colors"
      >
        <span className="text-xl 2xl:text-3xl font-sans font-bold text-brand-dark">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="w-5 h-5 2xl:w-10 2xl:h-10 text-brand-dark" />
        </motion.div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-8 2xl:px-12 py-6 2xl:py-10 border-t border-slate-50">
              <p className="text-lg 2xl:text-2xl font-sans text-brand-dark leading-relaxed font-medium">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};