import React from "react";

interface LogoProps {
  variant?: "dark" | "light"; // dark = dark text on light bg, light = light text on dark bg
  className?: string;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({ variant = "light", className = "", onClick }) => {
  const isLightMode = variant === "dark"; // on light bg

  return (
    <div 
      className={`inline-flex items-center cursor-pointer select-none ${className}`}
      onClick={onClick}
    >
      {/* Clean, premium text-only brand wordmark without icon as requested */}
      <span className="text-xl sm:text-2xl font-black tracking-tight">
        <span className={isLightMode ? "text-slate-900" : "text-white"}>Fincel</span>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-teal-300 to-teal-400">ora</span>
      </span>
    </div>
  );
};
