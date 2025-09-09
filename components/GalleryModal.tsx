
import React from 'react';
import { GalleryItem } from '../types';
import { GalleryCard } from './GalleryCard';
import { BookOpenIcon } from './Icons';

interface GalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: GalleryItem[];
  onSelectItem: (item: GalleryItem) => void;
  onDelete: (id: number) => void;
  onReuseItem: (item: GalleryItem) => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ isOpen, onClose, items, onSelectItem, onDelete, onReuseItem }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-40 flex flex-col transition-opacity duration-300" onClick={onClose}>
      <div className="flex-shrink-0 p-6 flex justify-between items-center">
        <h2 className="text-3xl font-bold text-white">คลังพรอมต์</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl font-light">&times;</button>
      </div>
      
      <div className="flex-grow p-6 overflow-y-auto" onClick={e => e.stopPropagation()}>
        {items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {items.sort((a, b) => b.timestamp - a.timestamp).map(item => (
              <GalleryCard 
                key={item.id}
                item={item}
                onSelect={onSelectItem}
                onDelete={onDelete}
                onReuse={onReuseItem}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
            <BookOpenIcon className="h-24 w-24 mb-4" />
            <h3 className="text-2xl font-semibold text-gray-400">คลังพรอมต์ของคุณว่างเปล่า</h3>
            <p className="mt-2 max-w-sm">สร้างพรอมต์และกด "บันทึกลงคลัง" เพื่อเก็บผลงานของคุณไว้ที่นี่</p>
          </div>
        )}
      </div>
    </div>
  );
};
