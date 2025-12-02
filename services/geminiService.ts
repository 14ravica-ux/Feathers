import { GoogleGenAI, Type } from "@google/genai";
import { AIRecommendation } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize only if key exists to prevent immediate crashes, handle checks in function
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const getBeautyRecommendation = async (concern: string): Promise<AIRecommendation> => {
  if (!ai) {
    // Fallback if no API key is present (for demo purposes)
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          modernTreatment: "Hydrating Facial",
          ayurvedicRemedy: "Turmeric & Honey Mask",
          tip: "Drink plenty of warm water with lemon to detoxify from within."
        });
      }, 1500);
    });
  }

  const modelId = "gemini-2.5-flash";
  
  const systemInstruction = `
    You are an expert esthetician named Monali who specializes in mixing modern western dermatology with traditional Indian Ayurvedic remedies.
    Your tone is warm, soothing, and professional.
    
    The user will provide a skin or hair concern.
    You must output a JSON object with three fields:
    1. modernTreatment: A suggestion of a clinical treatment (like Laser, Microneedling, Chemical Peel, or Hydrating Facial).
    2. ayurvedicRemedy: A suggestion of a traditional home remedy using ingredients like Turmeric, Neem, Amla, Rose Water, or Sandalwood.
    3. tip: A short, 1-sentence lifestyle tip based on Ayurveda.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: concern,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            modernTreatment: { type: Type.STRING },
            ayurvedicRemedy: { type: Type.STRING },
            tip: { type: Type.STRING },
          },
          required: ["modernTreatment", "ayurvedicRemedy", "tip"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AIRecommendation;

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback on error
    return {
      modernTreatment: "Consultation with Monali",
      ayurvedicRemedy: "Rose Water Mist",
      tip: "Please ensure your API Key is valid to receive personalized AI recommendations."
    };
  }
};
