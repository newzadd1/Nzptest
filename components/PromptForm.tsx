
import React, { useState } from 'react';
import { PromptData } from '../types';
import { Accordion } from './Accordion';

interface PromptFormProps {
  formData: PromptData;
  setFormData: React.Dispatch<React.SetStateAction<PromptData>>;
}

const formPlaceholders = {
  overall_mood: "เช่น อ่อนเยาว์, ขี้เล่น, อบอุ่น, ลึกลับ, หรูหรา",
  posture: "เช่น นั่งบนโซฟา, ยืนพิงกำแพง, นอนเล่นบนเตียง",
  expression: "เช่น ยิ้มหวาน, ขยิบตา, ทำหน้าบึ้ง, หัวเราะอย่างมีความสุข",
  hair_color: "เช่น ผมสีดำสนิท, ผมสีน้ำตาลช็อกโกแลต, ผมสีบลอนด์สว่าง",
  hair_style: "เช่น ผมยาวตรง, ผมลอนคลายๆ, ผมสั้นประบ่า",
  eye_makeup: "เช่น แต่งตาโทนสโมคกี้อาย, กรีดอายไลเนอร์เส้นคม, แต่งหน้าแบบธรรมชาติ",
  top_type: "เช่น เสื้อยืด, เสื้อเชิ้ต, บราลูกไม้, เสื้อครอป",
  top_color: "เช่น สีขาวบริสุทธิ์, สีดำ, สีชมพูพาสเทล",
  top_material: "เช่น ผ้าคอตตอนนุ่ม, ผ้าซาตินเงา, ผ้าไหมพรม",
  top_style: "เช่น สไตล์มินิมอล, สไตล์วินเทจ, สไตล์เซ็กซี่",
  bottom_type: "เช่น กางเกงยีนส์ขาสั้น, กระโปรงเทนนิส, กางเกงนอนขาสั้น",
  bottom_color: "เช่น สีฟ้าอ่อน, สีดำ, สีม่วงลาเวนเดอร์",
  bottom_material: "เช่น ผ้าเดนิม, ผ้าชีฟอง, ผ้าคอตตอน",
  bottom_style: "เช่น ทรงหลวมสบาย, ทรงรัดรูป, มีระบายลูกไม้",
  distinctive_features: "เช่น มีรอยสักรูปผีเสื้อที่ข้อเท้า, ใส่แว่นตากรอบกลม, มีไฝที่มุมปาก",
  background_elements: "เช่น โซฟานุ่มสีครีม, ผนังอิฐ, หน้าต่างบานใหญ่ที่มีแสงส่องเข้ามา, ชั้นหนังสือที่เต็มไปด้วยหนังสือเก่า",
  lighting: "เช่น แสงธรรมชาตินุ่มๆยามเช้า, แสงไฟนีออนจากป้ายในเมือง, แสงเทียนโรแมนติก",
  color_palette: "เช่น โทนสีพาสเทลอ่อนหวาน, โทนสีขาวดำคลาสสิก, โทนสีร้อนแรงสดใส",
  foreground_elements: "เช่น แก้วกาแฟที่วางอยู่บนโต๊ะ, กลีบดอกไม้ที่โปรยปราย, ไอควันที่ลอยขึ้นจากถ้วยชา",
  poetic_essence: "เช่น หญิงสาวในเมืองใหญ่ที่โดดเดี่ยว, แสงสุดท้ายของวันที่กำลังจะลับขอบฟ้า",
  underlying_meaning: "เช่น ภาพสะท้อนความงามในความเรียบง่าย, การค้นหาตัวตนในโลกที่วุ่นวาย"
};

const FormInput = ({ id, label, value, onChange, placeholder }: { id: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void; placeholder: string }) => (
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

const FormTextarea = ({ id, label, value, onChange, placeholder }: { id: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; placeholder: string }) => (
    <div className="mb-4">
        <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
        <textarea
            id={id}
            name={id}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={3}
            className="w-full bg-gray-800/50 border border-gray-600 rounded-md shadow-sm px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-pink-500 focus:border-pink-500 transition"
        />
    </div>
);

export const PromptForm: React.FC<PromptFormProps> = ({ formData, setFormData }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const keys = name.split('.');
    
    setFormData(prev => {
        let current: any = { ...prev };
        let ref: any = current;

        for (let i = 0; i < keys.length - 1; i++) {
            ref[keys[i]] = { ...ref[keys[i]] };
            ref = ref[keys[i]];
        }
        ref[keys[keys.length - 1]] = value;
        return current;
    });
  };

  const d = formData.image_description;

  return (
    <div className="space-y-4">
      <Accordion title="ภาพรวมและอารมณ์" defaultOpen={true}>
          <FormTextarea id="image_description.overall_mood" label="บรรยากาศโดยรวม" value={d.overall_mood} onChange={handleChange} placeholder={formPlaceholders.overall_mood} />
      </Accordion>

      <Accordion title="ตัวแบบ (Subject)">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
              <FormInput id="image_description.subject.type" label="ประเภท" value={d.subject.type} onChange={handleChange} placeholder="บุคคล, สัตว์, สิ่งของ" />
              <FormInput id="image_description.subject.gender" label="เพศ" value={d.subject.gender} onChange={handleChange} placeholder="หญิง, ชาย" />
              <FormInput id="image_description.subject.ethnicity" label="เชื้อชาติ" value={d.subject.ethnicity} onChange={handleChange} placeholder="ไทย, ญี่ปุ่น, ตะวันตก" />
              <FormInput id="image_description.subject.age_range" label="ช่วงอายุ" value={d.subject.age_range} onChange={handleChange} placeholder="20-25 ปี" />
          </div>
          <FormTextarea id="image_description.subject.posture" label="ท่าทาง" value={d.subject.posture} onChange={handleChange} placeholder={formPlaceholders.posture} />
          <FormTextarea id="image_description.subject.expression" label="การแสดงออก" value={d.subject.expression} onChange={handleChange} placeholder={formPlaceholders.expression} />
          <h4 className="text-md font-semibold text-pink-400 mt-4 mb-2">เส้นผมและดวงตา</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
              <FormInput id="image_description.subject.hair.color" label="สีผม" value={d.subject.hair.color} onChange={handleChange} placeholder={formPlaceholders.hair_color} />
              <FormInput id="image_description.subject.hair.style" label="ทรงผม" value={d.subject.hair.style} onChange={handleChange} placeholder={formPlaceholders.hair_style} />
              <FormInput id="image_description.subject.eyes.color" label="สีตา" value={d.subject.eyes.color} onChange={handleChange} placeholder="น้ำตาลเข้ม, ฟ้า, เขียว" />
              <FormInput id="image_description.subject.eyes.makeup" label="การแต่งตา" value={d.subject.eyes.makeup} onChange={handleChange} placeholder={formPlaceholders.eye_makeup} />
          </div>
          <h4 className="text-md font-semibold text-pink-400 mt-4 mb-2">ผิวและเสื้อผ้า</h4>
           <FormInput id="image_description.subject.skin_tone" label="สีผิว" value={d.subject.skin_tone} onChange={handleChange} placeholder="ผิวขาว, ผิวแทน, ผิวสองสี" />
           <div className="border border-gray-700 rounded-lg p-3 mt-2">
                <p className="font-medium text-gray-400">ท่อนบน</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 mt-2">
                    <FormInput id="image_description.subject.clothing.top.type" label="ประเภท" value={d.subject.clothing.top.type} onChange={handleChange} placeholder={formPlaceholders.top_type} />
                    <FormInput id="image_description.subject.clothing.top.color" label="สี" value={d.subject.clothing.top.color} onChange={handleChange} placeholder={formPlaceholders.top_color} />
                    <FormInput id="image_description.subject.clothing.top.material" label="วัสดุ" value={d.subject.clothing.top.material} onChange={handleChange} placeholder={formPlaceholders.top_material} />
                    <FormInput id="image_description.subject.clothing.top.style" label="สไตล์" value={d.subject.clothing.top.style} onChange={handleChange} placeholder={formPlaceholders.top_style} />
                </div>
           </div>
           <div className="border border-gray-700 rounded-lg p-3 mt-4">
                <p className="font-medium text-gray-400">ท่อนล่าง</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 mt-2">
                    <FormInput id="image_description.subject.clothing.bottom.type" label="ประเภท" value={d.subject.clothing.bottom.type} onChange={handleChange} placeholder={formPlaceholders.bottom_type} />
                    <FormInput id="image_description.subject.clothing.bottom.color" label="สี" value={d.subject.clothing.bottom.color} onChange={handleChange} placeholder={formPlaceholders.bottom_color} />
                    <FormInput id="image_description.subject.clothing.bottom.material" label="วัสดุ" value={d.subject.clothing.bottom.material} onChange={handleChange} placeholder={formPlaceholders.bottom_material} />
                    <FormInput id="image_description.subject.clothing.bottom.style" label="สไตล์" value={d.subject.clothing.bottom.style} onChange={handleChange} placeholder={formPlaceholders.bottom_style} />
                </div>
           </div>
          <h4 className="text-md font-semibold text-pink-400 mt-4 mb-2">ลักษณะอื่นๆ</h4>
          <FormInput id="image_description.subject.accessories.none_visible" label="เครื่องประดับ" value={d.subject.accessories.none_visible} onChange={handleChange} placeholder="ไม่มี, ต่างหูห่วง, สร้อยคอเงิน" />
          <FormTextarea id="image_description.subject.distinctive_features" label="ลักษณะเด่น" value={d.subject.distinctive_features} onChange={handleChange} placeholder={formPlaceholders.distinctive_features} />
      </Accordion>

      <Accordion title="ฉากและสภาพแวดล้อม (Setting)">
          <FormInput id="image_description.setting.location" label="สถานที่" value={d.setting.location} onChange={handleChange} placeholder="ห้องนอน, คาเฟ่, ถนนในเมืองตอนกลางคืน" />
          <FormTextarea id="image_description.setting.background.elements" label="องค์ประกอบพื้นหลัง" value={d.setting.background.elements} onChange={handleChange} placeholder={formPlaceholders.background_elements} />
          <FormTextarea id="image_description.setting.lighting" label="แสง" value={d.setting.background.lighting} onChange={handleChange} placeholder={formPlaceholders.lighting} />
          <FormTextarea id="image_description.setting.color_palette" label="โทนสี" value={d.setting.background.color_palette} onChange={handleChange} placeholder={formPlaceholders.color_palette} />
          <FormTextarea id="image_description.setting.foreground.elements" label="องค์ประกอบฉากหน้า" value={d.setting.foreground.elements} onChange={handleChange} placeholder={formPlaceholders.foreground_elements} />
      </Accordion>

      <Accordion title="การตีความทางศิลปะ (Artistic Interpretation)">
          <FormTextarea id="image_description.artistic_interpretation.poetic_essence" label="แก่นแท้เชิงกวี" value={d.artistic_interpretation.poetic_essence} onChange={handleChange} placeholder={formPlaceholders.poetic_essence} />
          <FormTextarea id="image_description.artistic_interpretation.underlying_meaning" label="ความหมายแฝง" value={d.artistic_interpretation.underlying_meaning} onChange={handleChange} placeholder={formPlaceholders.underlying_meaning} />
      </Accordion>
    </div>
  );
};
