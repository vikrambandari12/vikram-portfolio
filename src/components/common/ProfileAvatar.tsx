import React, { useState, useEffect, useRef } from 'react';
import { Camera, Upload, Check, User, Sparkles } from 'lucide-react';

interface ProfileAvatarProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
}

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  className = '',
  size = 'hero'
}) => {
  const [imageSrc, setImageSrc] = useState<string>('/profile.jpg');
  const [hasCustomImage, setHasCustomImage] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Check if user previously uploaded a preview image
    const stored = localStorage.getItem('vikram_portfolio_avatar');
    if (stored) {
      setImageSrc(stored);
      setHasCustomImage(true);
      return;
    }

    // Try testing /profile.jpg
    const img = new Image();
    img.src = '/profile.jpg';
    img.onload = () => {
      // If it's a valid image, use it
      setImageSrc('/profile.jpg');
      setHasCustomImage(true);
    };
    img.onerror = () => {
      // Keep default placeholder
      setHasCustomImage(false);
    };
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        setImageSrc(base64);
        setHasCustomImage(true);
        try {
          localStorage.setItem('vikram_portfolio_avatar', base64);
        } catch (err) {
          // Ignore localStorage size quota if any
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  // Dimensions based on size
  const dimensions = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32',
    hero: 'w-36 h-36 sm:w-44 sm:h-44'
  }[size];

  return (
    <div
      className={`relative group inline-block ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Glowing animated halo */}
      <div className="absolute -inset-1 bg-gradient-to-tr from-cyan-400 via-indigo-500 to-emerald-400 rounded-2xl blur-md opacity-70 group-hover:opacity-100 transition-opacity animate-pulse-slow" />

      {/* Main Avatar Container */}
      <div
        onClick={triggerUpload}
        className={`relative ${dimensions} rounded-2xl bg-dark-900 border-2 border-cyan-400/80 p-1 shadow-2xl overflow-hidden cursor-pointer transition-transform duration-300 group-hover:scale-[1.02] flex items-center justify-center`}
        title="Click to upload your photo or preview custom image"
      >
        {hasCustomImage ? (
          <img
            src={imageSrc}
            alt="Vikram Bandari"
            className="w-full h-full object-cover rounded-xl"
            onError={() => setHasCustomImage(false)}
          />
        ) : (
          <div className="w-full h-full rounded-xl bg-gradient-to-br from-dark-850 via-dark-800 to-dark-950 flex flex-col items-center justify-center relative p-3 text-center">
            {/* Tech background pattern */}
            <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

            {/* Monogram / Avatar Visual */}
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

            {/* Upload hint */}
            <div className="absolute inset-0 bg-dark-950/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-2 text-center">
              <Camera className="w-6 h-6 text-cyan-400 mb-1" />
              <span className="text-[11px] font-bold text-white">Add Your Photo</span>
              <span className="text-[9px] text-slate-400">Click to upload image</span>
            </div>
          </div>
        )}

        {/* Hover Upload Overlay if custom image exists */}
        {hasCustomImage && isHovered && (
          <div className="absolute inset-0 bg-dark-950/75 backdrop-blur-sm flex flex-col items-center justify-center transition-opacity text-center p-2">
            <Camera className="w-5 h-5 text-cyan-400 mb-1" />
            <span className="text-[10px] font-bold text-white">Change Photo</span>
            <span className="text-[8px] text-slate-300">Click to upload new</span>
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
