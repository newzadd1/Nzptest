
import React from 'react';
import { GalleryItem } from '../types';
import { ClipboardIcon, ClipboardCheckIcon } from './Icons';

interface GalleryDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: GalleryItem | null;
}

const renderPromptDetails = (data: any) => {
    return <pre className="text-xs text-gray-300 bg-black/30 p-4 rounded-lg overflow-auto max-h-60"><code>{JSON.stringify(data, null, 2)}</code></pre>;
};

export const GalleryDetailModal: React.FC<GalleryDetailModalProps> = ({ isOpen, onClose, item }) => {
  const [copied, setCopied] = React.useState(false);
  
  if (!isOpen || !item) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(item.summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 transition-opacity duration-300" onClick={onClose}>
      <div className="bg-gray-900/70 border border-white/20 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col m-4" onClick={e => e.stopPropagation()}>
        <div className="p-6 flex-shrink-0 flex justify-between items-center border-b border-white/10">
            <h2 className="text-2xl font-bold text-white">รายละเอียดพรอมต์</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl font-light">&times;</button>
        </div>
        
        <div className="p-6 overflow-y-auto space-y-6">
            <div className="w-full rounded-lg bg-black flex items-center justify-center">
                <img src={`data:image/jpeg;base64,${item.previewImage}`} alt="Prompt preview" className="max-w-full max-h-[60vh] object-contain rounded-lg" />
            </div>

            <div>
                <h3 className="text-lg font-semibold text-pink-400 mb-2">พรอมต์สรุป (ภาษาอังกฤษ)</h3>
                <div className="relative bg-black/30 p-4 rounded-lg">
                    <p className="text-gray-300">{item.summary}</p>
                    <button onClick={handleCopy} className="absolute top-2 right-2 p-2 rounded-full bg-white/10 hover:bg-white/20" aria-label="Copy prompt">
                        {copied ? <ClipboardCheckIcon className="h-5 w-5 text-green-400" /> : <ClipboardIcon className="h-5 w-5 text-gray-300" />}
                    </button>
                </div>
            </div>

            <div>
                <h3 className="text-lg font-semibold text-pink-400 mb-2">ข้อมูลพรอมต์ทั้งหมด (ภาษาไทย)</h3>
                {renderPromptDetails(item.promptData)}
            </div>
        </div>
      </div>
    </div>
  );
};
