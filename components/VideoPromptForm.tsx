
import React from 'react';
import { VideoPromptData, Scene } from '../types';
import { Accordion } from './Accordion';

interface VideoPromptFormProps {
  formData: VideoPromptData;
  setFormData: React.Dispatch<React.SetStateAction<VideoPromptData>>;
  onAddScene: () => void;
}

const formPlaceholders = {
  characters: "เช่น มาลี: หญิงสาวอายุ 22 ปี, ผมยาวสีดำ, ตากลมโต, สวมชุดเดรสสายเดี่ยวสีขาวลายดอกไม้เล็กๆ, ผิวขาวอมชมพู",
  locations: "เช่น ตลาดน้ำดำเนินสะดวกในตอนเช้า: บรรยากาศคึกคัก, แสงแดดอ่อนๆ, มีเรือพายขายของจำนวนมาก, บ้านไม้ริมคลอง",
  props: "เช่น กล้องฟิล์มรุ่นเก่า, สมุดบันทึกปกหนัง, ตะกร้าหวายสำหรับใส่ของ",
  description: "เช่น มาลีกำลังเดินเลือกซื้อผลไม้จากเรือขายของ",
  camera_shot: "เช่น Medium shot, Close-up, Tracking shot, Drone shot",
  pacing: "เช่น Slow motion, Fast-paced, Real-time",
  sound_design: "เช่น เสียงจอแจของตลาด, เสียงพายเรือ, เพลงไทยเดิมคลอเบาๆ"
};

const FormTextarea = ({ id, name, label, value, onChange, placeholder, rows = 3 }: { id: string; name?: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; placeholder: string; rows?: number }) => (
    <div className="mb-4">
        <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
        <textarea
            id={id}
            name={name || id}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            className="w-full bg-gray-800/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-pink-500 focus:border-pink-500 transition"
        />
    </div>
);

const FormInput = ({ id, name, label, value, onChange, placeholder }: { id: string; name: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder: string }) => (
    <div className="mb-4">
        <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
        <input
            type="text"
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-gray-800/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-pink-500 focus:border-pink-500 transition"
        />
    </div>
);

export const VideoPromptForm: React.FC<VideoPromptFormProps> = ({ formData, setFormData, onAddScene }) => {
  
  const handleCoreElementChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
        ...prev,
        core_elements: {
            ...prev.core_elements,
            [name]: value
        }
    }));
  };

  const handleSceneChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
        const newScenes = [...prev.scenes];
        newScenes[index] = { ...newScenes[index], [name]: value };
        return { ...prev, scenes: newScenes };
    });
  };

  return (
    <div className="space-y-4">
      <Accordion title="องค์ประกอบหลัก (เพื่อความต่อเนื่อง)" defaultOpen={true}>
          <p className="text-sm text-gray-300 mb-4">
            กำหนดรายละเอียดของส่วนประกอบที่จะปรากฏซ้ำๆ ในหลายซีน เพื่อให้ AI สร้างผลลัพธ์ที่มีความต่อเนื่องและเป็นเรื่องเดียวกัน
          </p>
          <FormTextarea
            id="core_characters"
            name="characters"
            label="ตัวละครหลัก (Main Characters)"
            value={formData.core_elements.characters}
            onChange={handleCoreElementChange}
            placeholder={formPlaceholders.characters}
            rows={3}
          />
          <FormTextarea
            id="core_locations"
            name="locations"
            label="สถานที่หลัก (Main Locations)"
            value={formData.core_elements.locations}
            onChange={handleCoreElementChange}
            placeholder={formPlaceholders.locations}
            rows={3}
          />
          <FormTextarea
            id="core_props"
            name="props"
            label="วัตถุ/อุปกรณ์สำคัญ (Key Props)"
            value={formData.core_elements.props}
            onChange={handleCoreElementChange}
            placeholder={formPlaceholders.props}
            rows={2}
          />
      </Accordion>

      <h3 className="text-xl font-semibold text-white pt-4">ลำดับซีน (Scenes)</h3>

      {formData.scenes.map((scene, index) => (
        <Accordion key={index} title={`ซีน ${index + 1}`}>
            <FormTextarea
                id={`scene_description_${index}`}
                name="description"
                label="คำอธิบายซีน"
                value={scene.description}
                onChange={(e) => handleSceneChange(index, e)}
                placeholder={formPlaceholders.description}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4">
                <FormInput
                    id={`camera_shot_${index}`}
                    name="camera_shot"
                    label="มุมกล้อง/การเคลื่อนกล้อง"
                    value={scene.camera_shot}
                    onChange={(e) => handleSceneChange(index, e)}
                    placeholder={formPlaceholders.camera_shot}
                />
                <FormInput
                    id={`pacing_${index}`}
                    name="pacing"
                    label="ความเร็วของซีน"
                    value={scene.pacing}
                    onChange={(e) => handleSceneChange(index, e)}
                    placeholder={formPlaceholders.pacing}
                />
                <FormInput
                    id={`sound_design_${index}`}
                    name="sound_design"
                    label="เสียงประกอบ/เพลง"
                    value={scene.sound_design}
                    onChange={(e) => handleSceneChange(index, e)}
                    placeholder={formPlaceholders.sound_design}
                />
            </div>
        </Accordion>
      ))}
       <div className="mt-6 flex justify-center">
        <button
          onClick={onAddScene}
          className="flex items-center justify-center gap-2 bg-white/10 text-gray-300 font-semibold py-2 px-5 rounded-lg shadow-md hover:bg-white/20 hover:text-white transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="เพิ่มซีนใหม่"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
          <span>เพิ่มซีน</span>
        </button>
      </div>
    </div>
  );
};
