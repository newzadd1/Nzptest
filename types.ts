
export interface PromptData {
  image_description: {
    overall_mood: string;
    subject: {
      type: string;
      gender: string;
      ethnicity: string;
      age_range: string;
      posture: string;
      expression: string;
      hair: {
        color: string;
        style: string;
      };
      eyes: {
        color: string;
        makeup: string;
      };
      skin_tone: string;
      clothing: {
        top: {
          type: string;
          color: string;
          material: string;
          style: string;
        };
        bottom: {
          type: string;
          color: string;
          material: string;
          style: string;
        };
      };
      accessories: {
        none_visible: string;
      };
      distinctive_features: string;
    };
    setting: {
      location: string;
      background: {
        elements: string; // Simplified for textarea
        lighting: string;
        color_palette: string;
      };
      foreground: {
        elements: string; // Simplified for textarea
      };
    };
    artistic_interpretation: {
      poetic_essence: string;
      underlying_meaning: string;
    };
  };
}


export const initialPromptData: PromptData = {
  image_description: {
    overall_mood: '',
    subject: {
      type: 'บุคคล',
      gender: 'หญิง',
      ethnicity: 'ชาวเอเชียตะวันออก, มีแนวโน้มเป็นคนไทย',
      age_range: 'วัยรุ่นตอนปลายถึง 20 ต้นๆ',
      posture: '',
      expression: '',
      hair: {
        color: '',
        style: '',
      },
      eyes: {
        color: 'สีน้ำตาลเข้ม',
        makeup: '',
      },
      skin_tone: 'ผิวขาวอมชมพู',
      clothing: {
        top: {
          type: '',
          color: '',
          material: '',
          style: '',
        },
        bottom: {
          type: '',
          color: '',
          material: '',
          style: '',
        },
      },
      accessories: {
        none_visible: 'ไม่มีเครื่องประดับที่มองเห็นได้ชัดเจน',
      },
      distinctive_features: '',
    },
    setting: {
      location: 'ในห้อง, อาจเป็นห้องนอนหรือห้องนั่งเล่น',
      background: {
        elements: '',
        lighting: '',
        color_palette: '',
      },
      foreground: {
        elements: '',
      },
    },
    artistic_interpretation: {
      poetic_essence: '',
      underlying_meaning: '',
    },
  },
};

export interface CoreElements {
  characters: string;
  locations: string;
  props: string;
}

// Types for Video Generation
export interface Scene {
  scene_number: number;
  description: string;
  camera_shot: string;
  pacing: string;
  sound_design: string;
}

export interface VideoPromptData {
  core_elements: CoreElements;
  scenes: Scene[];
}

export const initialVideoPromptData: VideoPromptData = {
  core_elements: {
    characters: '',
    locations: '',
    props: '',
  },
  scenes: [
    { scene_number: 1, description: '', camera_shot: '', pacing: '', sound_design: '' },
    { scene_number: 2, description: '', camera_shot: '', pacing: '', sound_design: '' },
    { scene_number: 3, description: '', camera_shot: '', pacing: '', sound_design: '' },
  ],
};

// Types for Web App Generation
export interface WebAppPromptData {
    appName: string;
    appDescription: string;
    targetAudience: string;
    coreFeatures: string;
    designStyle: string;
    colorPalette: string;
    technologies: string;
}

export const initialWebAppPromptData: WebAppPromptData = {
    appName: '',
    appDescription: '',
    targetAudience: '',
    coreFeatures: '',
    designStyle: '',
    colorPalette: '',
    technologies: '',
};

// Types for Gallery
export interface GalleryItem {
  id: number;
  type: 'image' | 'video' | 'webapp';
  timestamp: number;
  promptData: PromptData | VideoPromptData | WebAppPromptData;
  summary: string;
  previewImage: string; // base64 string
}
