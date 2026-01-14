import React, { useRef } from 'react';
import { SectionId } from '../types';
import { CASE_STUDIES } from '../constants';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const CaseStudies: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section 
      id={SectionId.CASE_STUDIES} 
      className="py-24 2xl:py-40 px-4 sm:px-6 lg:px-8 overflow-hidden" 
      aria-labelledby="case-studies-heading"
    >
      <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto">
        {/* Header with Navigation */}
        <div className="flex justify-between items-end mb-12 2xl:mb-20">
          <h2 id="case-studies-heading" className="text-4xl sm:text-5xl md:text-7xl 2xl:text-9xl font-sans font-bold text-brand-dark tracking-tighter">
            Case Study
          </h2>
          <div className="flex gap-4 mb-2 2xl:gap-8">
            <button 
              onClick={() => scroll('left')}
              className="p-3 2xl:p-6 bg-white rounded-full shadow-sm active:scale-95 transition-all text-brand-dark border border-black/5"
              aria-label="Previous case study"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 2xl:w-10 2xl:h-10" aria-hidden="true" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-3 2xl:p-6 bg-white rounded-full shadow-sm active:scale-95 transition-all text-brand-dark border border-black/5"
              aria-label="Next case study"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6 2xl:w-10 2xl:h-10" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Container */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-4 md:gap-[8px] 2xl:gap-4 pb-8 snap-x snap-mandatory scrollbar-none no-scrollbar"
        >
          {CASE_STUDIES.map((study, index) => (
            <article 
              key={index} 
              className="group flex-shrink-0 w-full md:w-[calc(50%-4px)] 2xl:w-[calc(50%-8px)] snap-start bg-white rounded-[12px] p-6 md:p-10 2xl:p-16 flex flex-col cursor-pointer border border-black/5"
              onClick={() => window.open(study.url, '_blank')}
            >
              <h3 className="text-2xl md:text-4xl 2xl:text-6xl font-sans font-bold text-brand-dark mb-10 2xl:mb-16 leading-tight group-hover:underline decoration-brand-dark decoration-2 underline-offset-8">
                {study.title}
              </h3>

              <div className="space-y-4 2xl:space-y-8 mb-8 2xl:mb-16 flex-grow">
                <div className="flex gap-3 text-lg 2xl:text-3xl items-baseline">
                  <span className="text-brand-muted font-normal font-sans text-sm md:text-lg">Buyer:</span>
                  <span className="text-brand-dark font-medium font-sans">{study.buyer}</span>
                </div>
                <div className="flex gap-3 text-lg 2xl:text-3xl items-baseline">
                  <span className="text-brand-muted font-normal font-sans text-sm md:text-lg">Industry:</span>
                  <span className="text-brand-dark font-medium font-sans">{study.industry}</span>
                </div>
              </div>

              {/* Workflow Image Container */}
              <div 
                className="relative aspect-[16/9] rounded-[8px] overflow-hidden bg-brand-dark shadow-inner"
                role="img"
                aria-label={`Visual representation of ${study.title} workflow`}
              >
                 <img 
                  src={study.image} 
                  alt=""
                  className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                 />
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-full h-full p-12 opacity-30 flex items-center justify-center">
                       <svg className="w-full h-full" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect x="5" y="25" width="15" height="10" rx="2" stroke="white" strokeWidth="1" />
                          <rect x="42.5" y="25" width="15" height="10" rx="2" stroke="white" strokeWidth="1" />
                          <rect x="80" y="25" width="15" height="10" rx="2" stroke="white" strokeWidth="1" />
                          <path d="M20 30H42.5M57.5 30H80" stroke="white" strokeWidth="1" strokeDasharray="2 2" />
                       </svg>
                    </div>
                 </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};