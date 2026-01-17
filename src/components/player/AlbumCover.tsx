'use client';

import { motion } from 'framer-motion';

interface AlbumCoverProps {
  coverUrl: string;
  isPlaying: boolean;
  size?: 'small' | 'medium' | 'large';
}

export function AlbumCover({ coverUrl, isPlaying, size = 'large' }: AlbumCoverProps) {
  const sizeClasses = {
    small: 'w-16 h-16',
    medium: 'w-48 h-48',
    large: 'w-64 h-64 md:w-80 md:h-80'
  };

  return (
    <div className="relative flex items-center justify-center">
      <motion.div
        className={`${sizeClasses[size]} rounded-full overflow-hidden shadow-2xl border-4 border-white/20`}
        animate={{ rotate: isPlaying ? 360 : 0 }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop'
        }}
      >
        <img
          src={coverUrl}
          alt="Album Cover"
          className="w-full h-full object-cover"
        />
      </motion.div>
    </div>
  );
}
