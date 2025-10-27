import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  backgroundImage?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '', glow = false, backgroundImage }) => {
  return (
    <div
      className={`relative overflow-hidden bg-card-bg rounded-3xl p-6 border-2 border-card-border ${
        glow ? 'neon-border-gradient hover:shadow-[0_0_20px_rgba(0,217,255,0.3),0_0_30px_rgba(0,128,255,0.3)]' : ''
      } transition-all duration-300 ${className}`}
    >
      {backgroundImage && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-card-bg/60 via-card-bg/80 to-card-bg" />
        </>
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
