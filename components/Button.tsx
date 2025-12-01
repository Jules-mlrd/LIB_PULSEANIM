import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  children, 
  ...props 
}) => {
  // Styles aligned with the "Terminal" DA
  const baseStyles = "relative inline-flex items-center justify-center font-mono uppercase tracking-widest transition-all focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed group border";
  
  const variants = {
    // Active/Strong: White background, Black text, bold
    primary: "bg-white text-black border-white hover:bg-gray-200 hover:border-gray-200 font-bold shadow-[0_0_15px_rgba(255,255,255,0.2)]",
    // Secondary: Transparent, White text, White Border
    secondary: "bg-transparent text-white border-white/40 hover:border-white hover:bg-white/5",
    // Outline: Subtle Gray
    outline: "bg-transparent text-gray-400 border-white/20 hover:border-white hover:text-white hover:bg-white/5",
    // Ghost: No border
    ghost: "border-transparent text-gray-500 hover:text-white bg-transparent",
  };

  const sizes = {
    sm: "px-3 py-1 text-[10px]",
    md: "px-5 py-2 text-xs",
    lg: "px-8 py-3 text-sm",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};