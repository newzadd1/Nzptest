
import React from 'react';
import { GalleryItem } from '../types';
import { TrashIcon, RefreshCwIcon } from './Icons';

interface GalleryCardProps {
  item: GalleryItem;
  onSelect: (item: GalleryItem) => void;
  onDelete: (id: number) => void;
  onReuse: (item: GalleryItem) => void;
}

export const GalleryCard: React.FC<GalleryCardProps> = ({ item, onSelect, onDelete, onReuse }) => {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Removed window.confirm because it can be blocked in sandboxed environments.
    // The item is now deleted immediately on click.
    onDelete(item.id);
  };

  const handleReuse = (e: React.MouseEvent) => {
    e.stopPropagation();
    onReuse(item);
  };

  const formattedDate = new Date(item.timestamp).toLocaleDateString('th-TH', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  
  const getTitle = (type: GalleryItem['type']) => {
    switch (type) {
        case 'image': return 'พรอมต์รูปภาพ';
        case 'video': return 'สตอรี่บอร์ดวิดีโอ';
        case 'webapp': return 'ข้อกำหนดเว็บแอพ';
        default: return 'พรอมต์';
    }
  }

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-lg overflow-hidden group relative transition-all duration-300 hover:shadow-2xl hover:border-white/30 transform hover:-translate-y-1">
      <div className="aspect-video w-full overflow-hidden cursor-pointer" onClick={() => onSelect(item)}>
        <img src={`data:image/jpeg;base64,${item.previewImage}`} alt="Prompt preview" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button onClick={handleReuse} className="p-2 rounded-full bg-black/50 hover:bg-blue-500 transition-colors" aria-label="ใช้ซ้ำ"><RefreshCwIcon className="h-4 w-4 text-white" /></button>
        <button onClick={handleDelete} className="p-2 rounded-full bg-black/50 hover:bg-red-500 transition-colors" aria-label="ลบ"><TrashIcon className="h-4 w-4 text-white" /></button>
      </div>
      <div className="p-4 bg-black/20">
        <p className="text-xs text-gray-400">{formattedDate}</p>
        <p className="text-sm font-semibold text-white truncate mt-1" title={item.summary}>{getTitle(item.type)}</p>
      </div>
    </div>
  );
};
