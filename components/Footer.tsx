import React from 'react';
import { SectionId } from '../types';
import { SITE_NAME } from '../constants';
import { Button } from './ui/Button';

interface FooterProps {
  onBookCall: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBookCall }) => {
  return (
    <footer 
      id={SectionId.CONTACT} 
      className="bg-brand-secondary text-brand-dark pt-16 md:pt-24 2xl:pt-40 pb-12 2xl:pb-24 px-4 sm:px-6 lg:px-8"
      aria-labelledby="footer-heading"
    >
      <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 2xl:gap-24 mb-20 md:mb-32 2xl:mb-48">
          <div className="max-w-xl 2xl:max-w-3xl">
            <h2 id="footer-heading" className="text-4xl md:text-8xl 2xl:text-9xl font-sans font-bold mb-6 tracking-tighter leading-tight">
              Ready to build?
            </h2>
            <p className="text-lg md:text-2xl 2xl:text-4xl font-sans font-medium mb-8 md:mb-16 leading-snug">
              Schedule a time to chat. We'll discuss your workflow, potential ROI, and if we're a good fit.
            </p>
            
            <Button 
              onClick={onBookCall}
              bgColor="bg-white"
              iconBgColor="bg-brand-secondary"
              iconColor="text-white"
              aria-label="Book a free consultation call"
            >
              Book a Call
            </Button>
          </div>

          <nav className="flex flex-col items-start lg:items-end gap-3 2xl:gap-6 text-base md:text-lg 2xl:text-2xl font-sans font-normal mt-8 lg:mt-0" aria-label="Footer navigation">
            <a href="#" className="hover:opacity-60 transition-opacity">About Us</a>
            <a href={`#${SectionId.SERVICES}`} className="hover:opacity-60 transition-opacity">Services</a>
            <a href={`#${SectionId.CONTACT}`} className="hover:opacity-60 transition-opacity">Contact</a>
            <a href="#" className="hover:opacity-60 transition-opacity">Privacy Policy</a>
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="pt-12 border-t border-black/10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            <div className="flex-1">
              <h1 className="text-[10vw] md:text-[6vw] lg:text-[80px] 2xl:text-[110px] 3xl:text-[140px] font-bricolage font-black tracking-tighter leading-none -ml-0.5 md:-ml-1 select-none break-all opacity-90">
                {SITE_NAME}.com
              </h1>
            </div>
            <div className="flex flex-wrap gap-6 md:gap-10 2xl:gap-16 text-sm md:text-base 2xl:text-2xl font-sans font-normal pb-2 md:pb-6">
              <a href="https://www.upwork.com/freelancers/noahhaile" target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity" aria-label="Visit our Upwork profile">Upwork</a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity" aria-label="Visit our GitHub">GitHub</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity" aria-label="Follow us on LinkedIn">LinkedIn</a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity" aria-label="Follow us on X">x.com</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};