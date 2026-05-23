import React from 'react';

export const TerraLogo = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 35 C10 35 6 25 6 15 C15 15 20 25 20 35 Z" fill="currentColor" className="text-emerald-500" />
    <path d="M20 35 C30 35 34 25 34 15 C25 15 20 25 20 35 Z" fill="currentColor" className="text-emerald-400 opacity-80 mix-blend-multiply" />
    <circle cx="28" cy="11" r="2.5" fill="currentColor" className="text-sky-400" />
    <path d="M22 6 A 8 8 0 0 1 33 17" stroke="currentColor" className="text-sky-400" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

export default TerraLogo;
