
import React from 'react';
import { WebAppPromptData } from '../types';
import { Accordion } from './Accordion';

interface WebAppPromptFormProps {
  formData: WebAppPromptData;
  setFormData: React.Dispatch<React.SetStateAction<WebAppPromptData>>;
}

const formPlaceholders = {
  appName: "เช่น 'TaskFlow', 'PhotoSphere', 'RecipeFinder'",
  appDescription: "เช่น 'แอพจัดการงานสำหรับฟรีแลนซ์', 'โซเชียลมีเดียสำหรับช่างภาพ', 'แหล่งรวมสูตรอาหารพร้อมรายการช้อปปิ้ง'",
  targetAudience: "เช่น 'นักเรียนนักศึกษา', 'ทีมพัฒนาซอฟต์แวร์', 'คนรักสุขภาพ'",
  coreFeatures: "- การยืนยันตัวตนผู้ใช้ (Login/Signup)\n- การสร้างและแก้ไขโปรเจกต์\n- แดชบอร์ดแสดงผลข้อมูล",
  designStyle: "เช่น 'มินิมอลและสะอาด', 'นีโอ-บรูทัลลิสต์', 'สไตล์องค์กร', 'สนุกสนานและมีสีสัน'",
  colorPalette: "เช่น 'โทนสีฟ้า-ขาว', 'สีเข้ม (Dark mode) พร้อมสีม่วงเป็นสีหลัก', 'สีเอิร์ธโทน'",
  technologies: "เช่น 'React, Tailwind CSS, Firebase', 'Vue.js, Node.js, MongoDB', 'Next.js, Vercel'"
};

const FormInput = ({ id, label, value, onChange, placeholder }: { id: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder: string }) => (
    <div className="mb-4">
        <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
        <input
            type="text"
            id={id}
            name={id}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-gray-800/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-pink-500 focus:border-pink-500 transition"
        />
    </div>
);

const FormTextarea = ({ id, label, value, onChange, placeholder, rows = 3 }: { id: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; placeholder: string, rows?: number }) => (
    <div className="mb-4">
        <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
        <textarea
            id={id}
            name={id}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            className="w-full bg-gray-800/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-pink-500 focus:border-pink-500 transition"
        />
    </div>
);

export const WebAppPromptForm: React.FC<WebAppPromptFormProps> = ({ formData, setFormData }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const d = formData;

  return (
    <div className="space-y-4">
      <Accordion title="แนวคิดหลัก (Core Concept)" defaultOpen={true}>
          <FormInput id="appName" label="ชื่อเว็บแอพ" value={d.appName} onChange={handleChange} placeholder={formPlaceholders.appName} />
          <FormTextarea id="appDescription" label="คำอธิบายสั้นๆ" value={d.appDescription} onChange={handleChange} placeholder={formPlaceholders.appDescription} rows={2}/>
          <FormInput id="targetAudience" label="กลุ่มเป้าหมาย" value={d.targetAudience} onChange={handleChange} placeholder={formPlaceholders.targetAudience} />
      </Accordion>

      <Accordion title="ฟังก์ชันการทำงาน (Functionality)">
          <FormTextarea id="coreFeatures" label="ฟีเจอร์หลัก" value={d.coreFeatures} onChange={handleChange} placeholder={formPlaceholders.coreFeatures} rows={5}/>
      </Accordion>

      <Accordion title="การออกแบบและเทคโนโลยี (Design & Tech)">
          <FormInput id="designStyle" label="สไตล์การออกแบบ" value={d.designStyle} onChange={handleChange} placeholder={formPlaceholders.designStyle} />
          <FormInput id="colorPalette" label="ชุดสีหลัก" value={d.colorPalette} onChange={handleChange} placeholder={formPlaceholders.colorPalette} />
          <FormInput id="technologies" label="เทคโนโลยีที่ต้องการ" value={d.technologies} onChange={handleChange} placeholder={formPlaceholders.technologies} />
      </Accordion>
    </div>
  );
};
