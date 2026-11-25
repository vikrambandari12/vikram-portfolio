import React, { useState } from 'react';

interface ProfileAvatarProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
}

const IMAGE_CANDIDATES = [
  '/assets/images/profile.png',
  '/assets/images/profile.jpeg',
  '/assets/images/profile.jpg',
  '/assets/images/profile.png.jpeg',
];

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  className = '',
  size = 'hero'
}) => {
  const [candidateIndex, setCandidateIndex] = useState(0);
  const imageFailed = candidateIndex >= IMAGE_CANDIDATES.length;

  // Dimensions based on size
  const dimensions = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32',
    hero: 'w-36 h-36 sm:w-44 sm:h-44'
  }[size];

  return (
    <div className={`relative group inline-block ${className}`}>
      {/* Glowing animated halo */}
      <div className="absolute -inset-1 bg-gradient-to-tr from-cyan-400 via-indigo-500 to-emerald-400 rounded-2xl blur-md opacity-70 group-hover:opacity-100 transition-opacity animate-pulse-slow" />

      {/* Main Avatar Container */}
      <div
        className={`relative ${dimensions} rounded-2xl bg-dark-900 border-2 border-cyan-400/80 p-1 shadow-2xl overflow-hidden flex items-center justify-center`}
      >
        {!imageFailed ? (
          <img
            key={IMAGE_CANDIDATES[candidateIndex]}
            src={IMAGE_CANDIDATES[candidateIndex]}
            alt="Vikram Bandari"
            className="w-full h-full object-cover rounded-xl"
            loading="eager"
            decoding="async"
            onError={() => setCandidateIndex((prev) => prev + 1)}
          />
        ) : (
          /* Fallback Monogram Placeholder */
          <div className="w-full h-full rounded-xl bg-gradient-to-br from-dark-850 via-dark-800 to-dark-950 flex flex-col items-center justify-center relative p-3 text-center">
            {/* Tech background pattern */}
            <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

            {/* Monogram */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-cyan-500/20 to-indigo-500/30 border border-cyan-400/40 flex items-center justify-center mb-2 shadow-glow-cyan">
              <span className="font-mono font-extrabold text-2xl sm:text-3xl text-gradient-cyan">
                VB
              </span>
            </div>

            <span className="text-[10px] font-mono font-bold text-cyan-300 tracking-wider uppercase">
              Vikram Bandari
            </span>
            <span className="text-[9px] font-mono text-slate-400">
              .NET 8 • Angular • React
            </span>
            <span className="text-[8px] font-mono text-slate-500 mt-0.5">
              Drop photo → public/assets/images/profile.png
            </span>
          </div>
        )}
      </div>

      {/* Online Availability Status Dot */}
      <div
        className="absolute -bottom-1 -right-1 px-2.5 py-0.5 rounded-full bg-dark-900 border border-emerald-400/80 shadow-glow-emerald flex items-center gap-1.5 z-10"
        title="Open to Any Domain"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span className="text-[10px] font-mono font-bold text-emerald-300">
          ANY DOMAIN
        </span>
      </div>
    </div>
  );
};
