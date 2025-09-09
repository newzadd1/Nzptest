
import { GoogleGenAI, Type } from "@google/genai";
import { PromptData, VideoPromptData, WebAppPromptData } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = 'gemini-2.5-flash';

// --- IMAGE GENERATION SCHEMAS AND FUNCTIONS ---

const imageResponseSchema = {
    type: Type.OBJECT,
    properties: {
        image_description: {
            type: Type.OBJECT,
            properties: {
                overall_mood: { type: Type.STRING, description: "บรรยากาศโดยรวมของภาพเป็นภาษาไทย" },
                subject: {
                    type: Type.OBJECT,
                    properties: {
                        type: { type: Type.STRING, description: "ประเภทของตัวแบบ (เช่น บุคคล, สัตว์) เป็นภาษาไทย" },
                        gender: { type: Type.STRING, description: "เพศของตัวแบบ เป็นภาษาไทย" },
                        ethnicity: { type: Type.STRING, description: "เชื้อชาติของตัวแบบ เป็นภาษาไทย" },
                        age_range: { type: Type.STRING, description: "ช่วงอายุของตัวแบบ เป็นภาษาไทย" },
                        posture: { type: Type.STRING, description: "ท่าทางของตัวแบบ เป็นภาษาไทย" },
                        expression: { type: Type.STRING, description: "การแสดงออกทางสีหน้า เป็นภาษาไทย" },
                        hair: {
                            type: Type.OBJECT,
                            properties: {
                                color: { type: Type.STRING, description: "สีผม เป็นภาษาไทย" },
                                style: { type: Type.STRING, description: "ทรงผม เป็นภาษาไทย" }
                            }
                        },
                        eyes: {
                            type: Type.OBJECT,
                            properties: {
                                color: { type: Type.STRING, description: "สีตา เป็นภาษาไทย" },
                                makeup: { type: Type.STRING, description: "การแต่งหน้าบริเวณดวงตา เป็นภาษาไทย" }
                            }
                        },
                        skin_tone: { type: Type.STRING, description: "สีผิว เป็นภาษาไทย" },
                        clothing: {
                            type: Type.OBJECT,
                            properties: {
                                top: {
                                    type: Type.OBJECT,
                                    properties: {
                                        type: { type: Type.STRING, description: "ประเภทเสื้อผ้าท่อนบน เป็นภาษาไทย" },
                                        color: { type: Type.STRING, description: "สีเสื้อผ้าท่อนบน เป็นภาษาไทย" },
                                        material: { type: Type.STRING, description: "วัสดุเสื้อผ้าท่อนบน เป็นภาษาไทย" },
                                        style: { type: Type.STRING, description: "สไตล์เสื้อผ้าท่อนบน เป็นภาษาไทย" }
                                    }
                                },
                                bottom: {
                                    type: Type.OBJECT,
                                    properties: {
                                        type: { type: Type.STRING, description: "ประเภทเสื้อผ้าท่อนล่าง เป็นภาษาไทย" },
                                        color: { type: Type.STRING, description: "สีเสื้อผ้าท่อนล่าง เป็นภาษาไทย" },
                                        material: { type: Type.STRING, description: "วัสดุเสื้อผ้าท่อนล่าง เป็นภาษาไทย" },
                                        style: { type: Type.STRING, description: "สไตล์เสื้อผ้าท่อนล่าง เป็นภาษาไทย" }
                                    }
                                }
                            }
                        },
                        accessories: {
                            type: Type.OBJECT,
                            properties: {
                                none_visible: { type: Type.STRING, description: "เครื่องประดับ (ถ้าไม่มีให้ระบุว่าไม่มี) เป็นภาษาไทย" }
                            }
                        },
                        distinctive_features: { type: Type.STRING, description: "ลักษณะเด่นของตัวแบบ เป็นภาษาไทย" }
                    }
                },
                setting: {
                    type: Type.OBJECT,
                    properties: {
                        location: { type: Type.STRING, description: "สถานที่ เป็นภาษาไทย" },
                        background: {
                            type: Type.OBJECT,
                            properties: {
                                elements: { type: Type.STRING, description: "องค์ประกอบในพื้นหลัง เป็นภาษาไทย" },
                                lighting: { type: Type.STRING, description: "ลักษณะแสง เป็นภาษาไทย" },
                                color_palette: { type: Type.STRING, description: "โทนสีโดยรวม เป็นภาษาไทย" }
                            }
                        },
                        foreground: {
                            type: Type.OBJECT,
                            properties: {
                                elements: { type: Type.STRING, description: "องค์ประกอบในฉากหน้า เป็นภาษาไทย" }
                            }
                        }
                    }
                },
                artistic_interpretation: {
                    type: Type.OBJECT,
                    properties: {
                        poetic_essence: { type: Type.STRING, description: "แก่นแท้เชิงกวี, คำบรรยายสั้นๆ ที่สร้างสรรค์ เป็นภาษาไทย" },
                        underlying_meaning: { type: Type.STRING, description: "ความหมายเบื้องหลังหรือเรื่องราวของภาพ เป็นภาษาไทย" }
                    }
                }
            }
        }
    }
};

export const generateImagePromptFromTheme = async (theme: string): Promise<PromptData> => {
  const prompt = `จากธีม "${theme}" โปรดสร้างรายละเอียดสำหรับพรอมต์เจนภาพอย่างสร้างสรรค์และมีรายละเอียดสูง โดยตอบกลับเป็นภาษาไทยและเป็นโครงสร้าง JSON ที่กำหนดเท่านั้น`;
  
  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: imageResponseSchema,
    }
  });

  const jsonText = response.text.trim();
  const parsed = JSON.parse(jsonText);
  return parsed as PromptData;
};

export const translateAndSummarizeImage = async (data: PromptData): Promise<string> => {
    const prompt = `Please translate the following Thai descriptions into English and then synthesize them into a single, cohesive, and detailed paragraph suitable for an image generation AI. Format the output as a comma-separated list of keywords and phrases.

Input JSON (Thai):
\`\`\`json
${JSON.stringify(data, null, 2)}
\`\`\`

Output format: A single paragraph of descriptive English keywords.
Example output: "photo of a beautiful Thai woman in her early 20s, playful wink, long black hair, sitting on a plush sofa in a cozy, sunlit living room, wearing a white bralette and lavender lounge shorts, soft natural lighting, hyperrealistic, detailed skin, 8k"`;

    const response = await ai.models.generateContent({
        model,
        contents: prompt,
    });
    return response.text;
};

export const improveImagePrompt = async (prompt: string): Promise<string> => {
    const systemInstruction = `You are a creative assistant for image generation. Your task is to take a user's prompt and make it more vivid, detailed, and imaginative. Add artistic elements like camera angles, lighting styles, and overall mood. Structure the output clearly, but return it as a single, cohesive paragraph.`;
    
    const userPrompt = `Improve and enhance the following image generation prompt. Make it more creative and descriptive.

Original prompt: "${prompt}"

Enhanced prompt:`;

    const response = await ai.models.generateContent({
        model,
        contents: userPrompt,
        config: {
            systemInstruction: systemInstruction,
        }
    });
    return response.text;
};

export const rateImagePrompt = async (prompt: string): Promise<number> => {
    const systemInstruction = `You are an AI prompt evaluator. Your job is to rate an image generation prompt on a scale of 1 to 5 stars.
- 1 star: Vague, uninspired, very little detail.
- 2 stars: Some basic detail but lacks creativity.
- 3 stars: A decent prompt with enough detail for a standard image.
- 4 stars: Very detailed, creative, with good potential for an interesting image.
- 5 stars: Exceptionally detailed, highly imaginative, and likely to produce a unique, high-quality masterpiece.
You must only respond with a single number (1, 2, 3, 4, or 5) and nothing else.`;

    const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
            systemInstruction: systemInstruction,
        }
    });

    const ratingText = response.text.trim();
    const rating = parseInt(ratingText, 10);
    
    if (isNaN(rating) || rating < 1 || rating > 5) {
        console.warn(`Gemini returned an invalid rating: "${ratingText}".`);
        return 3; // Return a neutral rating
    }
    
    return rating;
};

// --- VIDEO GENERATION SCHEMAS AND FUNCTIONS ---

const videoSceneSchema = {
    type: Type.OBJECT,
    properties: {
        scene_number: { type: Type.INTEGER, description: "ลำดับของซีน" },
        description: { type: Type.STRING, description: "คำอธิบายสิ่งที่เกิดขึ้นในซีนนี้ เป็นภาษาไทย" },
        camera_shot: { type: Type.STRING, description: "ประเภทของช็อตกล้อง (เช่น wide shot, close-up) เป็นภาษาไทย" },
        pacing: { type: Type.STRING, description: "ความเร็วของซีน (เช่น slow motion, fast-paced) เป็นภาษาไทย" },
        sound_design: { type: Type.STRING, description: "เสียงประกอบหรือเพลง (เช่น ambient sounds, upbeat music) เป็นภาษาไทย" },
    },
    required: ["scene_number", "description", "camera_shot"]
};

const videoResponseSchema = {
    type: Type.OBJECT,
    properties: {
        core_elements: {
            type: Type.OBJECT,
            description: "องค์ประกอบหลักที่จะปรากฏต่อเนื่องในหลายซีน",
            properties: {
                characters: { type: Type.STRING, description: "คำอธิบายตัวละครหลักโดยละเอียด (ลักษณะ, การแต่งกาย) เป็นภาษาไทย" },
                locations: { type: Type.STRING, description: "คำอธิบายสถานที่หลักโดยละเอียด (บรรยากาศ, สิ่งของ) เป็นภาษาไทย" },
                props: { type: Type.STRING, description: "คำอธิบายวัตถุหรืออุปกรณ์สำคัญที่ปรากฏซ้ำๆ เป็นภาษาไทย" },
            }
        },
        scenes: {
            type: Type.ARRAY,
            items: videoSceneSchema
        }
    },
    required: ["core_elements", "scenes"]
};

const cleanJsonString = (str: string): string => {
    let jsonString = str.trim();
    if (jsonString.startsWith('```json')) {
        jsonString = jsonString.substring(7);
    }
    if (jsonString.startsWith('```')) {
        jsonString = jsonString.substring(3);
    }
    if (jsonString.endsWith('```')) {
        jsonString = jsonString.slice(0, -3);
    }
    return jsonString.trim();
};


export const generateVideoStoryboardFromTheme = async (theme: string, sceneCount: number): Promise<VideoPromptData> => {
    const prompt = `จากธีม "${theme}" โปรดสร้างสตอรี่บอร์ดสำหรับวิดีโอที่มีความยาว ${sceneCount} ซีน โดยแต่ละซีนมีความยาวประมาณ 8 วินาที
1.  ใน "core_elements" ให้กำหนดรายละเอียดของ 'characters', 'locations', และ 'props' อย่างชัดเจน เพื่อใช้เป็นข้อมูลอ้างอิงและรักษาความต่อเนื่องตลอดทั้งวิดีโอ
2.  สร้างเรื่องราวที่ต่อเนื่องกันในแต่ละซีน โดยอ้างอิงจาก core_elements
3.  สำหรับแต่ละซีน ให้ระบุรายละเอียด: description, camera_shot, pacing, และ sound_design
4.  ตอบกลับเป็นภาษาไทยและใช้โครงสร้าง JSON ที่กำหนดเท่านั้น`;

    const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: videoResponseSchema,
        }
    });

    const jsonText = response.text.trim();
    const parsed = JSON.parse(jsonText);
    return parsed as VideoPromptData;
};

export const summarizeVideo = async (data: VideoPromptData): Promise<string> => {
    const prompt = `You are an AI assistant for creating text-to-video prompts. Your task is to process a Thai video storyboard and convert it into a structured JSON object in English for a video generation AI like Google Veo.

The JSON output must have two main keys:
1. "consistent_elements": An object containing detailed descriptions of characters, locations, or items that must remain consistent across scenes. Translate the Thai descriptions from the 'core_elements' object in the input into detailed English descriptions.
2. "storyboard": An array of objects, where each object represents a scene. Each scene object should contain:
    - "scene": The scene number (e.g., "Scene 1").
    - "duration_seconds": The duration of the scene in seconds (always 8).
    - "prompt": A detailed, cinematic description of the action, camera work, pacing, and sound for that specific scene. This prompt should reference elements from "consistent_elements" to ensure continuity.

Input JSON (Thai):
\`\`\`json
${JSON.stringify(data, null, 2)}
\`\`\`

Your response MUST be ONLY the JSON object, without any surrounding text or markdown.
`;

    const response = await ai.models.generateContent({
        model,
        contents: prompt,
    });
    return cleanJsonString(response.text);
};

export const improveVideoPrompt = async (prompt: string): Promise<string> => {
    const systemInstruction = `You are an expert cinematographer and scriptwriter. Your task is to enhance a video prompt provided in a JSON format. You must maintain the JSON structure.
Your goal is to make the prompt more cinematic, visually striking, and emotionally resonant.
- In "consistent_elements", add more specific details to make the elements more vivid.
- In each scene's "prompt" within the "storyboard", add specific details about camera movement (e.g., 'a slow dolly zoom in'), lighting ('dramatic chiaroscuro lighting'), lens choice ('anamorphic lens flare'), and more vivid action descriptions.
- Do NOT change the structure of the JSON. Only enhance the string values.
- Your response MUST be ONLY the enhanced JSON object, without any surrounding text or markdown.`;
    
    const userPrompt = `Improve and enhance the following video generation prompt.

Original prompt JSON:
\`\`\`json
${prompt}
\`\`\`

Enhanced cinematic prompt JSON:`;

    const response = await ai.models.generateContent({
        model,
        contents: userPrompt,
        config: {
            systemInstruction: systemInstruction,
        }
    });
    return cleanJsonString(response.text);
};

// --- WEB APP GENERATION SCHEMAS AND FUNCTIONS ---

const webAppResponseSchema = {
    type: Type.OBJECT,
    properties: {
        appName: { type: Type.STRING, description: "ชื่อเว็บแอพพลิเคชั่น เป็นภาษาไทยหรืออังกฤษก็ได้" },
        appDescription: { type: Type.STRING, description: "คำอธิบายสั้นๆ ว่าแอพนี้ทำอะไร เป็นภาษาไทย" },
        targetAudience: { type: Type.STRING, description: "กลุ่มผู้ใช้งานเป้าหมายของแอพนี้ เป็นภาษาไทย" },
        coreFeatures: { type: Type.STRING, description: "รายการฟังก์ชันการทำงานหลักของแอพ โดยใช้ bullet points เป็นภาษาไทย" },
        designStyle: { type: Type.STRING, description: "สไตล์การออกแบบที่ต้องการ (เช่น มินิมอล, นีโอ-บรูทัลลิสต์, หรูหรา) เป็นภาษาไทย" },
        colorPalette: { type: Type.STRING, description: "ชุดสีหลักที่ต้องการใช้ในแอพ เป็นภาษาไทย" },
        technologies: { type: Type.STRING, description: "เทคโนโลยี, เฟรมเวิร์ค หรือไลบรารีที่แนะนำ (เช่น React, Vue, Svelte) เป็นภาษาไทย" },
    },
    required: ["appName", "appDescription", "coreFeatures"]
};

export const generateWebAppPromptFromTheme = async (theme: string): Promise<WebAppPromptData> => {
    const prompt = `จากธีม "${theme}" โปรดสร้างรายละเอียดสำหรับข้อกำหนดเว็บแอพพลิเคชัน (Web App Specification) อย่างสร้างสรรค์และครบถ้วน โดยตอบกลับเป็นภาษาไทยและเป็นโครงสร้าง JSON ที่กำหนดเท่านั้น`;

    const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: webAppResponseSchema,
        }
    });
    
    const jsonText = response.text.trim();
    const parsed = JSON.parse(jsonText);
    return parsed as WebAppPromptData;
};

export const summarizeWebApp = async (data: WebAppPromptData): Promise<string> => {
    const prompt = `Please process the following Thai web app specification and synthesize it into a clear and concise English summary suitable for a developer or a code generation AI. The summary should be a single paragraph.

Input JSON (Thai):
\`\`\`json
${JSON.stringify(data, null, 2)}
\`\`\`

Output format: A single paragraph in English that describes the web app's name, purpose, target audience, key features, design style, and tech stack.
`;
    const response = await ai.models.generateContent({
        model,
        contents: prompt,
    });
    return response.text;
};

export const improveWebAppPrompt = async (prompt: string): Promise<string> => {
    const systemInstruction = `You are a Senior Product Manager. Your task is to take a user's web app concept and make the specification more detailed, actionable, and robust for a development team. Add specific user stories, clarify technical requirements, and suggest potential edge cases to consider. Return the output as a single, enhanced paragraph.`;
    
    const userPrompt = `Improve and enhance the following web app specification. Make it more detailed and professional.

Original specification: "${prompt}"

Enhanced specification:`;

    const response = await ai.models.generateContent({
        model,
        contents: userPrompt,
        config: {
            systemInstruction: systemInstruction,
        }
    });
    return response.text;
};


// --- IMAGE PREVIEW GENERATION ---
export const generatePreviewImage = async (prompt: string, mode: 'image' | 'video' | 'webapp'): Promise<string> => {
    let imageGenPrompt = prompt;

    // If the prompt is a JSON string (from a video), create a more effective text prompt from it.
    if (mode === 'video') {
        try {
            const parsed = JSON.parse(prompt);
            if (parsed.consistent_elements && parsed.storyboard) {
                const { consistent_elements, storyboard } = parsed;
                const elementsDescription = Object.values(consistent_elements).join(', ');
                let sceneVisuals = "";
                if (storyboard && Array.isArray(storyboard) && storyboard.length > 0 && storyboard[0].prompt) {
                    sceneVisuals = storyboard[0].prompt
                        .replace(/sound design:.*|pacing:.*|sound of.*|ambient noise.*|music.*|real-time pacing.*|slow motion.*|fast-paced.*/gi, '')
                        .replace(/, ,/g, ',')
                        .trim();
                }
                imageGenPrompt = `Cinematic still photo, ${elementsDescription}, in a scene described as: ${sceneVisuals}`;
            }
        } catch (e) { /* Not a JSON string, proceed with original prompt */ }
    } else if (mode === 'webapp') {
        imageGenPrompt = `A conceptual, abstract image representing a web application. The theme is "${prompt}". Use minimalist UI elements, wireframes, digital nodes, glowing data streams. Clean, modern, tech-inspired aesthetic.`;
    }

    const finalImagePrompt = `${imageGenPrompt}, 8k, photorealistic, high detail, cinematic lighting`;

    try {
        const response = await ai.models.generateImages({
            model: 'imagen-3.0-generate-002',
            prompt: finalImagePrompt,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/jpeg',
              aspectRatio: '16:9',
            },
        });
    
        if (response.generatedImages && response.generatedImages.length > 0 && response.generatedImages[0].image?.imageBytes) {
            return response.generatedImages[0].image.imageBytes;
        } else {
            console.error("Image generation failed: No image data in response.", {
                promptSent: finalImagePrompt,
                apiResponse: response,
            });
            throw new Error("การสร้างภาพตัวอย่างล้มเหลว ระบบไม่สามารถสร้างภาพได้ อาจเป็นเพราะพรอมต์ไม่สอดคล้องกับนโยบายความปลอดภัย โปรดลองปรับแก้พรอมต์");
        }
    } catch (e) {
        console.error("Image generation process failed.", {
            promptSent: finalImagePrompt,
            error: e,
        });
        
        if (e instanceof Error) {
            throw e;
        }

        throw new Error("การสร้างภาพตัวอย่างล้มเหลวเนื่องจากข้อผิดพลาดที่ไม่คาดคิด");
    }
};
