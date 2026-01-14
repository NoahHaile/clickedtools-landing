import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';
import { SITE_NAME } from '../constants';
import { SectionId } from '../types';

interface NavbarProps {
  onBookCall: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookCall }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { label: 'Why Us', href: `#${SectionId.PRICING}` },
    { label: 'Services', href: `#${SectionId.SERVICES}` },
    { label: 'Case Studies', href: `#${SectionId.CASE_STUDIES}` },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      className="fixed w-full z-50 top-6 md:top-8 px-4 md:px-6 flex justify-center pointer-events-none"
    >
      <div className="max-w-[960px] w-full flex flex-col items-center pointer-events-auto">
        {/* Navbar Main Container */}
        <div className="w-full bg-white rounded-[16px] p-3 md:p-4 flex items-center justify-between border border-black/5">
          
          {/* Left: Logo Section */}
          <div className="flex items-center gap-2 md:gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-9 h-9 md:w-11 md:h-11 bg-brand-dark rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="#99D666" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="font-bold font-bricolage text-xl md:text-2xl tracking-tight text-brand-dark flex items-baseline">
              {SITE_NAME}<span className="font-medium font-bricolage text-sm md:text-xl">.com</span>
            </span>
          </div>

          {/* Desktop Links - Centered */}
          <div className="hidden md:flex items-center gap-8 lg:gap-12">
            {navLinks.map((link) => (
              <a 
                key={link.label}
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-base lg:text-lg font-sans font-normal text-brand-dark"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Right: CTA */}
          <div className="hidden md:flex items-center">
            <button 
              onClick={onBookCall}
              className="flex items-center gap-4"
            >
              <span className="font-bold font-sans text-base lg:text-lg text-brand-dark">Book a Call</span>
              <div className="bg-brand-primary w-9 h-9 lg:w-11 lg:h-11 rounded-full flex items-center justify-center">
                <ChevronRight className="w-4 h-4 lg:w-5 lg:h-5 text-brand-dark" strokeWidth={3} />
              </div>
            </button>
          </div>

          {/* Mobile Right: Hamburger Circle */}
          <button 
            onClick={toggleMenu}
            className="md:hidden bg-brand-primary w-11 h-11 rounded-full flex items-center justify-center active:scale-90"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5 text-brand-dark" />
            ) : (
              <div className="flex flex-col gap-1 items-center">
                <div className="w-5 h-0.5 bg-brand-dark rounded-full"></div>
                <div className="w-5 h-0.5 bg-brand-dark rounded-full"></div>
              </div>
            )}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="w-full mt-3 bg-white rounded-[16px] border border-black/5 p-6 md:hidden animate-fade-in-up">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.label}
                  href={link.href} 
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-lg font-sans font-normal text-brand-dark py-4 border-b border-slate-50"
                >
                  {link.label}
                </a>
              ))}
              <button 
                onClick={() => { onBookCall(); setIsMenuOpen(false); }}
                className="mt-2 flex items-center justify-between bg-brand-primary text-brand-dark w-full px-6 py-4 rounded-[12px] font-bold font-sans text-lg"
              >
                Book a Call
                <ChevronRight className="w-6 h-6 text-brand-dark" />
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.nav>
  );
};