import React from 'react';
import { ChevronRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode;
  bgColor?: string;
  iconBgColor?: string;
  textColor?: string;
  iconColor?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  icon = <ChevronRight className="w-5 h-5 md:w-5 md:h-5 2xl:w-8 2xl:h-8" strokeWidth={3} />,
  bgColor = "bg-brand-beige",
  iconBgColor = "bg-brand-primary",
  textColor = "text-brand-dark",
  iconColor = "text-brand-dark",
  className = '', 
  ...props 
}) => {
  return (
    <button 
      className={`
        ${bgColor} 
        rounded-[10px] 
        pl-6 md:pl-8 2xl:pl-12 
        pr-2 py-2 md:py-3 2xl:py-5 
        flex items-center gap-4 md:gap-6 2xl:gap-10 
        shadow-sm hover:shadow-md transition-all group border border-black/5
        w-fit
        ${className}
      `}
      {...props}
    >
      <span className={`font-medium font-sans text-sm md:text-lg 2xl:text-2xl ${textColor} leading-tight`}>
        {children}
      </span>
      <div className={`${iconBgColor} p-2 md:p-2.5 2xl:p-4 rounded-full flex-shrink-0 flex items-center justify-center transition-transform group-hover:scale-105`}>
        {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement<any>, { className: `${(icon as React.ReactElement<any>).props.className || ''} ${iconColor}` }) : icon}
      </div>
    </button>
  );
};