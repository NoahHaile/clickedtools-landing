import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'checklist' | 'faq';
  title: string;
  description: string;
  ctaText: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({ 
  isOpen, 
  onClose,
  mode,
  title,
  description,
  ctaText
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-[2px]">
      <div className="bg-brand-beige rounded-[24px] w-full max-w-[540px] max-h-[90vh] shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-y-auto no-scrollbar relative animate-fade-in-up p-8 md:p-12 pt-20 md:pt-12">
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 p-2 bg-white rounded-lg shadow-sm text-brand-dark hover:opacity-70 transition-all z-20 outline-none"
        >
          <X className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        <div className="flex flex-col items-center text-center">
          <h3 className="text-3xl md:text-5xl font-sans font-bold text-brand-dark mb-4 leading-[1.15] tracking-tight w-full">
            {title}
          </h3>
          <p className="text-brand-muted font-sans text-base md:text-xl mb-8 md:mb-10 leading-relaxed max-w-[420px]">
            {description}
          </p>
          
          <form className="w-full space-y-6 md:space-y-8 text-left">
            {mode === 'checklist' ? (
              <>
                <div>
                  <label className="block text-base md:text-lg font-sans font-bold text-brand-dark mb-2 md:mb-3">Where should I send the goods?</label>
                  <input 
                    type="email" 
                    required
                    className="w-full bg-white border border-slate-200 rounded-[12px] px-4 py-3 md:px-5 md:py-4 focus:ring-2 focus:ring-brand-dark/10 outline-none transition-shadow text-brand-dark font-sans text-base md:text-lg placeholder:text-[#71717A]" 
                    placeholder="someone@example.com" 
                  />
                </div>
                
                <div>
                  <label className="block text-base md:text-lg font-sans font-bold text-brand-dark mb-2 md:mb-3">Description</label>
                  <textarea 
                    className="w-full bg-white border border-slate-200 rounded-[12px] px-4 py-3 md:px-5 md:py-4 focus:ring-2 focus:ring-brand-dark/10 outline-none transition-shadow min-h-[120px] md:min-h-[140px] text-brand-dark font-sans text-base md:text-lg placeholder:text-[#71717A] resize-none" 
                    placeholder="Currently I copy data from email to excel then cry for 20 minutes..."
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-base md:text-lg font-sans font-bold text-brand-dark mb-2 md:mb-3">Full Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-white border border-slate-200 rounded-[12px] px-4 py-3 md:px-5 md:py-4 focus:ring-2 focus:ring-brand-dark/10 outline-none transition-shadow text-brand-dark font-sans text-base md:text-lg placeholder:text-[#71717A]" 
                    placeholder="John Doe" 
                  />
                </div>
                <div>
                  <label className="block text-base md:text-lg font-sans font-bold text-brand-dark mb-2 md:mb-3">Email</label>
                  <input 
                    type="email" 
                    required
                    className="w-full bg-white border border-slate-200 rounded-[12px] px-4 py-3 md:px-5 md:py-4 focus:ring-2 focus:ring-brand-dark/10 outline-none transition-shadow text-brand-dark font-sans text-base md:text-lg placeholder:text-[#71717A]" 
                    placeholder="someone@example.com" 
                  />
                </div>
                <div>
                  <label className="block text-base md:text-lg font-sans font-bold text-brand-dark mb-2 md:mb-3">Question</label>
                  <textarea 
                    required
                    className="w-full bg-white border border-slate-200 rounded-[12px] px-4 py-3 md:px-5 md:py-4 focus:ring-2 focus:ring-brand-dark/10 outline-none transition-shadow min-h-[120px] text-brand-dark font-sans text-base md:text-lg placeholder:text-[#71717A] resize-none" 
                    placeholder="I want to know if you can automate my..."
                  />
                </div>
              </>
            )}

            <div className="pt-2 pb-6">
              <button 
                type="submit"
                className="w-full bg-brand-dark text-white font-sans font-bold text-lg py-4 md:py-5 rounded-[12px] hover:bg-black transition-all shadow-lg active:scale-[0.98] outline-none"
                onClick={(e) => { e.preventDefault(); alert('Request sent! (Demo)'); onClose(); }}
              >
                {ctaText}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};