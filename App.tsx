
import React, { useState, useCallback, useEffect } from 'react';
import { PromptData, initialPromptData, VideoPromptData, initialVideoPromptData, WebAppPromptData, initialWebAppPromptData, Scene, GalleryItem } from './types';
import { PromptForm } from './components/PromptForm';
import { VideoPromptForm } from './components/VideoPromptForm';
import { WebAppPromptForm } from './components/WebAppPromptForm';
import { SummaryDisplay } from './components/SummaryDisplay';
import { SparklesIcon, WandIcon, BookOpenIcon } from './components/Icons';
import { ModeSwitcher } from './components/ModeSwitcher';
import { GalleryModal } from './components/GalleryModal';
import { GalleryDetailModal } from './components/GalleryDetailModal';
import {
  generateImagePromptFromTheme,
  generateVideoStoryboardFromTheme,
  generateWebAppPromptFromTheme,
  translateAndSummarizeImage,
  summarizeVideo,
  summarizeWebApp,
  improveImagePrompt,
  improveVideoPrompt,
  improveWebAppPrompt,
  rateImagePrompt,
  generatePreviewImage,
} from './services/geminiService';


export default function App() {
  const [mode, setMode] = useState<'image' | 'video' | 'webapp'>('image');
  const [formData, setFormData] = useState<PromptData>(initialPromptData);
  const [videoFormData, setVideoFormData] = useState<VideoPromptData>(initialVideoPromptData);
  const [webAppFormData, setWebAppFormData] = useState<WebAppPromptData>(initialWebAppPromptData);
  const [sceneCount, setSceneCount] = useState(3);
  const [theme, setTheme] = useState('');
  const [summary, setSummary] = useState('');
  const [rating, setRating] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [isImproving, setIsImproving] = useState(false);
  const [isRating, setIsRating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Gallery States
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const storedItems = localStorage.getItem('promptGallery');
      if (storedItems) {
        setGalleryItems(JSON.parse(storedItems));
      }
    } catch (e) {
      console.error("Failed to load gallery from localStorage", e);
      setGalleryItems([]);
    }
  }, []);

  // Save to localStorage when items change
  useEffect(() => {
    try {
      localStorage.setItem('promptGallery', JSON.stringify(galleryItems));
    } catch (e) {
      console.error("Failed to save gallery to localStorage", e);
    }
  }, [galleryItems]);

  useEffect(() => {
    if (mode !== 'video') return;
    setVideoFormData(prev => {
        const newScenes: Scene[] = Array.from({ length: sceneCount }, (_, i) => {
            return prev.scenes[i] || { scene_number: i + 1, description: '', camera_shot: '', pacing: '', sound_design: '' };
        });
        return { ...prev, scenes: newScenes };
    });
  }, [sceneCount]);
  
  const handleGenerateFromTheme = useCallback(async () => {
    if (!theme.trim() || isGenerating) return;
    setIsGenerating(true);
    setError(null);
    setSummary('');
    setRating(0);

    try {
      if (mode === 'image') {
        const result = await generateImagePromptFromTheme(theme);
        setFormData(result);
      } else if (mode === 'video') {
        const result = await generateVideoStoryboardFromTheme(theme, sceneCount);
        const scenesWithCorrectNumbers = result.scenes.slice(0, sceneCount).map((scene, i) => ({ ...scene, scene_number: i + 1 }));
        setVideoFormData({
            core_elements: result.core_elements,
            scenes: scenesWithCorrectNumbers
        });
      } else if (mode === 'webapp') {
        const result = await generateWebAppPromptFromTheme(theme);
        setWebAppFormData(result);
      }
    } catch (e) {
      setError('ไม่สามารถสร้างไอเดียได้ โปรดลองอีกครั้ง');
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  }, [theme, isGenerating, mode, sceneCount]);

  const handleImprovePrompt = useCallback(async () => {
    if (!summary.trim() || isImproving) return;
    setIsImproving(true);
    setError(null);
    try {
      let result;
      if (mode === 'image') {
        result = await improveImagePrompt(summary);
      } else if (mode === 'video') {
        result = await improveVideoPrompt(summary);
      } else if (mode === 'webapp') {
        result = await improveWebAppPrompt(summary);
      }
      if (result) {
        setSummary(result);
      }
      if (mode === 'image') setRating(0);
    } catch (e) {
      setError('ไม่สามารถปรับปรุงพรอมต์ได้ โปรดลองอีกครั้ง');
      console.error(e);
    } finally {
      setIsImproving(false);
    }
  }, [summary, isImproving, mode]);

  const handleRatePrompt = useCallback(async () => {
    if (!summary.trim() || isRating || mode !== 'image') return;
    setIsRating(true);
    setError(null);
    try {
      const result = await rateImagePrompt(summary);
      setRating(result);
    } catch (e) {
      setError('ไม่สามารถให้คะแนนได้ โปรดลองอีกครั้ง');
      console.error(e);
    } finally {
      setIsRating(false);
    }
  }, [summary, isRating, mode]);

  useEffect(() => {
    if (mode !== 'image') return;
    
    const hasData = Object.values(formData.image_description).some(val => {
        if (typeof val === 'string') return val.trim() !== '';
        if (typeof val === 'object' && val !== null) return Object.keys(val).length > 0 && Object.values(val).some(v => typeof v === 'string' && v.trim() !== '' || (typeof v === 'object' && v !== null && Object.keys(v).length > 0));
        return false;
    });

    if (!hasData) {
        setSummary('');
        setRating(0);
        return;
    }

    const handler = setTimeout(async () => {
      setIsSummarizing(true);
      setError(null);
      try {
        const result = await translateAndSummarizeImage(formData);
        setSummary(result);
        setRating(0);
      } catch (e) {
        setError('ไม่สามารถสร้างสรุปได้ โปรดลองอีกครั้ง');
        console.error(e);
      } finally {
        setIsSummarizing(false);
      }
    }, 1500);

    return () => clearTimeout(handler);
  }, [formData, mode]);

  useEffect(() => {
    if (mode !== 'video') return;

    const hasData = Object.values(videoFormData.core_elements).some(val => val.trim() !== '') || videoFormData.scenes.some(s => s.description.trim() !== '');

    if (!hasData) {
        setSummary('');
        return;
    }

    const handler = setTimeout(async () => {
        setIsSummarizing(true);
        setError(null);
        try {
            const result = await summarizeVideo(videoFormData);
            setSummary(result);
        } catch (e) {
            setError('ไม่สามารถสร้างสรุปได้ โปรดลองอีกครั้ง');
            console.error(e);
        } finally {
            setIsSummarizing(false);
        }
    }, 1500);

    return () => clearTimeout(handler);
  }, [videoFormData, mode]);

  useEffect(() => {
    if (mode !== 'webapp') return;
    
    const hasData = Object.values(webAppFormData).some(val => typeof val === 'string' && val.trim() !== '');

    if (!hasData) {
        setSummary('');
        return;
    }

    const handler = setTimeout(async () => {
        setIsSummarizing(true);
        setError(null);
        try {
            const result = await summarizeWebApp(webAppFormData);
            setSummary(result);
        } catch (e) {
            setError('ไม่สามารถสร้างสรุปได้ โปรดลองอีกครั้ง');
            console.error(e);
        } finally {
            setIsSummarizing(false);
        }
    }, 1500);

    return () => clearTimeout(handler);
  }, [webAppFormData, mode]);
  
  useEffect(() => {
    setTheme('');
    setSummary('');
    setRating(0);
    setError(null);
    setFormData(initialPromptData);
    setVideoFormData(initialVideoPromptData);
    setWebAppFormData(initialWebAppPromptData);
  }, [mode]);

  const handleAddScene = () => {
    if (sceneCount < 10) {
      setSceneCount(prev => prev + 1);
    }
  };

  const handleSaveToGallery = useCallback(async () => {
    if (!summary || isSaving) return;
    setIsSaving(true);
    setError(null);
    
    let currentPromptData: PromptData | VideoPromptData | WebAppPromptData;
    if (mode === 'image') {
        currentPromptData = formData;
    } else if (mode === 'video') {
        currentPromptData = videoFormData;
    } else {
        currentPromptData = webAppFormData;
    }

    try {
      const previewImage = await generatePreviewImage(summary, mode);
      const newItem: GalleryItem = {
        id: Date.now(),
        type: mode,
        timestamp: Date.now(),
        promptData: currentPromptData,
        summary,
        previewImage,
      };
      setGalleryItems(prev => [...prev, newItem]);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('ไม่สามารถสร้างภาพตัวอย่างและบันทึกได้ โปรดลองอีกครั้ง');
      }
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  }, [summary, mode, formData, videoFormData, webAppFormData, isSaving]);

  const handleDeleteGalleryItem = (id: number) => {
    setGalleryItems(prev => prev.filter(item => item.id !== id));
  };

  const handleReuseGalleryItem = (item: GalleryItem) => {
    setMode(item.type);
    if (item.type === 'image') {
      setFormData(item.promptData as PromptData);
    } else if (item.type === 'video') {
      const videoData = item.promptData as VideoPromptData;
      setVideoFormData(videoData);
      setSceneCount(videoData.scenes.length);
    } else if (item.type === 'webapp') {
        setWebAppFormData(item.promptData as WebAppPromptData);
    }
    setIsGalleryOpen(false);
    setSelectedGalleryItem(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handleSelectGalleryItem = (item: GalleryItem) => {
    setSelectedGalleryItem(item);
  };
  
  const handleCloseDetailModal = () => {
    setSelectedGalleryItem(null);
  }

  const renderForm = () => {
    switch(mode) {
        case 'image':
            return <PromptForm formData={formData} setFormData={setFormData} />;
        case 'video':
            return <VideoPromptForm formData={videoFormData} setFormData={setVideoFormData} onAddScene={handleAddScene} />;
        case 'webapp':
            return <WebAppPromptForm formData={webAppFormData} setFormData={setWebAppFormData} />;
        default:
            return null;
    }
  };


  return (
    <div className="min-h-screen w-full bg-gray-900 text-gray-200 bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2071&auto=format&fit=crop')" }}>
      <main className="min-h-screen w-full bg-black/60 backdrop-blur-xl p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <header className="text-center mb-6">
            <div className="flex justify-between items-start">
              <div className="flex-1"></div> {/* Spacer */}
              <div className="flex-1">
                  <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                  AI Prompt Architect
                  </h1>
                  <p className="mt-2 text-lg text-gray-300">สร้างสรรค์พรอมต์สำหรับเจนภาพ, วิดีโอ, และเว็บแอพด้วย AI</p>
              </div>
              <div className="flex-1 flex justify-end">
                  <button 
                      onClick={() => setIsGalleryOpen(true)} 
                      className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-gray-200 font-semibold py-2 px-4 shadow-md hover:bg-white/20 hover:text-white transform hover:scale-105 transition-all duration-300"
                      aria-label="เปิดคลังพรอมต์"
                  >
                      <BookOpenIcon className="h-5 w-5" />
                      <span className="hidden sm:inline">คลังพรอมต์</span>
                  </button>
              </div>
            </div>
          </header>

          <ModeSwitcher mode={mode} setMode={setMode} />

          {error && (
            <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg relative my-6" role="alert">
              <strong className="font-bold">เกิดข้อผิดพลาด: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <div className="relative p-6 my-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-2xl shadow-black/30">
            <div className="absolute -top-3 -left-3 bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-1 rounded-full text-sm font-semibold text-white flex items-center gap-2 shadow-lg">
                <WandIcon className="h-4 w-4" />
                เริ่มต้นที่นี่
            </div>
            <p className="text-lg font-medium text-gray-200 mb-3">กำหนดธีมหลัก หรือไอเดียตั้งต้น</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder={
                    mode === 'image' ? "เช่น Sexy, Fantasy world, Cyberpunk city, สาวไทยในชุดนักเรียน" : 
                    mode === 'video' ? "เช่น หุ่นยนต์ผู้โดดเดี่ยวตามหาเพื่อน, การผจญภัยในป่าลึก" :
                    "เช่น แอพจดโน้ต, แพลตฟอร์ม E-learning, ร้านค้า E-commerce"
                }
                className="flex-grow bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-300"
              />
               {mode === 'video' && (
                <div className="flex items-center gap-2 bg-white/5 border border-white/20 rounded-lg px-4 py-3">
                    <label htmlFor="sceneCount" className="text-gray-300 font-medium">จำนวนซีน:</label>
                    <input
                        type="number"
                        id="sceneCount"
                        value={sceneCount}
                        onChange={(e) => setSceneCount(Math.max(1, parseInt(e.target.value) || 1))}
                        min="1"
                        max="10"
                        className="w-16 bg-transparent text-white text-center font-bold focus:outline-none"
                    />
                </div>
               )}
              <button
                onClick={handleGenerateFromTheme}
                disabled={isGenerating || !theme.trim()}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
              >
                {isGenerating ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                    <SparklesIcon className="h-5 w-5" />
                )}
                <span>{isGenerating ? 'กำลังสร้างสรรค์...' : 'AI ช่วยคิด'}</span>
              </button>
            </div>
             <p className="text-xs text-gray-400 mt-2">AI จะช่วยเติมรายละเอียดทั้งหมดในฟอร์มด้านล่างให้คุณ สามารถกดซ้ำเพื่อสุ่มใหม่ได้</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              {renderForm()}
            </div>
            <div className="lg:col-span-2">
              <SummaryDisplay
                mode={mode}
                summary={summary}
                rating={rating}
                isLoadingSummary={isSummarizing}
                isImproving={isImproving}
                isRating={isRating}
                onImprove={handleImprovePrompt}
                onRate={handleRatePrompt}
                onSaveToGallery={handleSaveToGallery}
                isSaving={isSaving}
              />
            </div>
          </div>
        </div>
      </main>
      <GalleryModal 
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        items={galleryItems}
        onSelectItem={handleSelectGalleryItem}
        onDelete={handleDeleteGalleryItem}
        onReuseItem={handleReuseGalleryItem}
      />
      <GalleryDetailModal 
        isOpen={!!selectedGalleryItem}
        onClose={handleCloseDetailModal}
        item={selectedGalleryItem}
      />
    </div>
  );
}
