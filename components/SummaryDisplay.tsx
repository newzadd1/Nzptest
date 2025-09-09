
import React, { useState, useMemo } from 'react';
import { ClipboardIcon, ClipboardCheckIcon, WandIcon, StarSolidIcon, SaveIcon } from './Icons';

interface SummaryDisplayProps {
  mode: 'image' | 'video' | 'webapp';
  summary: string;
  rating: number;
  isLoadingSummary: boolean;
  isImproving: boolean;
  isRating: boolean;
  onImprove: () => void;
  onRate: () => void;
  onSaveToGallery: () => void;
  isSaving: boolean;
}

const Star = ({ filled }: { filled: boolean }) => (
    <StarSolidIcon className={`h-6 w-6 transition-colors duration-300 ${filled ? 'text-yellow-400' : 'text-gray-600'}`} />
);

const isJsonString = (str: string) => {
    if (typeof str !== 'string' || !str.trim().startsWith('{') || !str.trim().endsWith('}')) {
      return false;
    }
    try {
        JSON.parse(str);
    } catch (e) {
        return false;
    }
    return true;
};

export const SummaryDisplay: React.FC<SummaryDisplayProps> = ({
  mode,
  summary,
  rating,
  isLoadingSummary,
  isImproving,
  isRating,
  onImprove,
  onRate,
  onSaveToGallery,
  isSaving,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (summary) {
      navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const improveButtonText = useMemo(() => {
    switch (mode) {
      case 'image': return 'AI ช่วยปรับปรุงพรอมต์';
      case 'video': return 'AI ปรับปรุงสตอรี่บอร์ด';
      case 'webapp': return 'AI ปรับปรุงข้อกำหนด';
      default: return 'AI ช่วยปรับปรุง';
    }
  }, [mode]);

  const improvingButtonText = useMemo(() => {
    switch (mode) {
      case 'image':
      case 'video':
      case 'webapp':
        return 'กำลังปรับปรุง...';
      default:
        return 'กำลังปรับปรุง...';
    }
  }, [mode]);


  const isSummaryJson = useMemo(() => mode === 'video' && isJsonString(summary), [mode, summary]);
  const displaySummary = useMemo(() => {
      if (isSummaryJson) {
          try {
              return JSON.stringify(JSON.parse(summary), null, 2);
          } catch {
              return summary; // Fallback
          }
      }
      return summary;
  }, [summary, isSummaryJson]);

  return (
    <div className="sticky top-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-2xl shadow-black/30 p-6 h-full min-h-[400px] flex flex-col">
      <h2 className="text-2xl font-bold text-white mb-4">สรุปพรอมต์ (ภาษาอังกฤษ)</h2>

      <div className="flex-grow relative bg-black/20 rounded-lg p-4 border border-gray-700 min-h-[200px] flex items-center justify-center">
        {isLoadingSummary ? (
            <div className="text-center text-gray-400">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-400 mx-auto mb-2"></div>
                กำลังแปลและสรุป...
            </div>
        ) : summary ? (
            isSummaryJson ? (
                <pre className="text-gray-300 text-xs leading-relaxed whitespace-pre-wrap w-full overflow-x-auto">
                    <code>{displaySummary}</code>
                </pre>
            ) : (
                <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">{displaySummary}</p>
            )
        ) : (
          <p className="text-gray-500 text-center">กรอกข้อมูลในฟอร์มเพื่อสร้างสรุปพรอมต์ที่นี่</p>
        )}
         <button onClick={handleCopy} className="absolute top-2 right-2 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors" aria-label="Copy prompt">
            {copied ? <ClipboardCheckIcon className="h-5 w-5 text-green-400" /> : <ClipboardIcon className="h-5 w-5 text-gray-300" />}
         </button>
      </div>
      
      <div className="mt-auto pt-4 space-y-4">
        {mode === 'image' && (
            <div>
                <h3 className="font-semibold text-white mb-2 text-sm">คุณภาพพรอมต์</h3>
                <div className="flex justify-between items-center bg-black/20 p-3 rounded-lg">
                    <div className="flex items-center gap-1" aria-label={`Rating: ${rating} out of 5 stars`}>
                        {isRating ? (
                            <span className="text-sm text-gray-400 italic">กำลังให้คะแนน...</span>
                        ) : (
                            [1, 2, 3, 4, 5].map((star) => <Star key={star} filled={star <= rating} />)
                        )}
                    </div>
                    <button
                        onClick={onRate}
                        disabled={isRating || !summary || isLoadingSummary}
                        className="flex items-center gap-2 text-sm bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                    >
                        {isRating ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        ) : (
                            <StarSolidIcon className="h-4 w-4" />
                        )}
                        <span>ให้คะแนน</span>
                    </button>
                </div>
            </div>
        )}
        
        <button
          onClick={onImprove}
          disabled={isImproving || !summary || isLoadingSummary || isSaving}
          className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-blue-500 to-teal-400 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
        >
          {isImproving ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
          ) : (
              <WandIcon className="h-5 w-5" />
          )}
          <span>{isImproving ? improvingButtonText : improveButtonText}</span>
        </button>

        <button
            onClick={onSaveToGallery}
            disabled={isSaving || !summary || isLoadingSummary || isImproving}
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
        >
            {isSaving ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            ) : (
                <SaveIcon className="h-5 w-5" />
            )}
            <span>{isSaving ? 'กำลังบันทึก...' : 'บันทึกลงคลัง'}</span>
        </button>
      </div>
    </div>
  );
};
