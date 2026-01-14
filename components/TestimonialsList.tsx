import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { SectionId } from '../types';
import { TESTIMONIALS } from '../constants';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

export const TestimonialsList: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id={SectionId.TESTIMONIALS} className="py-16 md:py-24 2xl:py-40 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto">
        {/* Header with Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-row justify-between items-center md:items-end mb-8 md:mb-12 2xl:mb-20 gap-4"
        >
          <h2 className="text-3xl sm:text-4xl md:text-7xl 2xl:text-9xl font-sans font-bold text-brand-dark whitespace-nowrap">
            Testimonials
          </h2>
          <div className="flex gap-2 sm:gap-4 2xl:gap-8 shrink-0">
            <button 
              onClick={() => scroll('left')}
              className="p-2.5 sm:p-3 2xl:p-6 bg-white rounded-full shadow-sm hover:shadow-md transition-all text-brand-dark"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 2xl:w-10 2xl:h-10" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-2.5 sm:p-3 2xl:p-6 bg-white rounded-full shadow-sm hover:shadow-md transition-all text-brand-dark"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6 2xl:w-10 2xl:h-10" />
            </button>
          </div>
        </motion.div>

        {/* Horizontal Scroll Container */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          ref={scrollRef}
          className="flex overflow-x-auto gap-4 md:gap-[8px] 2xl:gap-4 pb-8 snap-x snap-mandatory no-scrollbar"
        >
          {TESTIMONIALS.map((testimonial, index) => (
            <div 
              key={index} 
              className="flex-shrink-0 w-full md:w-[calc(50%-6px)] lg:w-[calc(33.333%-6px)] 2xl:w-[calc(33.333%-10px)] snap-start bg-white rounded-[10px] p-6 md:p-10 2xl:p-16 border border-black/5 flex flex-col justify-between min-h-[400px]"
            >
              <div>
                <h3 className="text-lg 2xl:text-3xl font-sans font-bold text-brand-dark mb-4 md:mb-6 2xl:mb-12 line-clamp-2">
                  {testimonial.task}
                </h3>
                <p className="text-brand-dark text-sm md:text-base 2xl:text-2xl font-sans leading-relaxed mb-8 md:mb-12 2xl:mb-20">
                  {testimonial.content}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mt-auto gap-4">
                <div className="flex flex-col">
                  <span className="font-bold font-sans text-base md:text-lg 2xl:text-3xl text-brand-dark">{testimonial.author}</span>
                  <span className="text-brand-muted text-xs md:text-sm 2xl:text-xl font-medium font-sans">{testimonial.role}</span>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 md:w-5 md:h-5 2xl:w-8 2xl:h-8 fill-brand-secondary text-brand-secondary" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};