
import React from 'react';
import { ImageIcon, VideoIcon, GlobeIcon } from './Icons';

interface ModeSwitcherProps {
  mode: 'image' | 'video' | 'webapp';
  setMode: (mode: 'image' | 'video' | 'webapp') => void;
}

export const ModeSwitcher: React.FC<ModeSwitcherProps> = ({ mode, setMode }) => {
  const baseClasses = "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm sm:text-base font-semibold transition-all duration-300 transform focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 focus-visible:ring-pink-500";
  const inactiveClasses = "text-gray-300 hover:bg-white/10";
  const activeClasses = "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105";

  return (
    <div className="max-w-xl mx-auto bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl shadow-lg p-1.5 flex gap-1.5 mb-8">
      <button
        onClick={() => setMode('image')}
        className={`${baseClasses} ${mode === 'image' ? activeClasses : inactiveClasses}`}
        aria-pressed={mode === 'image'}
      >
        <ImageIcon className="h-5 w-5" />
        สร้างภาพนิ่ง
      </button>
      <button
        onClick={() => setMode('video')}
        className={`${baseClasses} ${mode === 'video' ? activeClasses : inactiveClasses}`}
        aria-pressed={mode === 'video'}
      >
        <VideoIcon className="h-5 w-5" />
        สร้างวิดีโอ
      </button>
       <button
        onClick={() => setMode('webapp')}
        className={`${baseClasses} ${mode === 'webapp' ? activeClasses : inactiveClasses}`}
        aria-pressed={mode === 'webapp'}
      >
        <GlobeIcon className="h-5 w-5" />
        สร้างเว็บแอพ
      </button>
    </div>
  );
};
