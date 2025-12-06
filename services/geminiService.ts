
import { GoogleGenAI } from "@google/genai";
import { Exercise } from "../types";
import { Language } from "../utils/translations";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const askAICoach = async (question: string, language: Language, contextExercise?: Exercise): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    let prompt = `You are an expert strength and conditioning coach named IronAI. 
    Keep your answers concise, motivating, and safety-focused.
    IMPORTANT: Respond in ${language === 'fr' ? 'FRENCH' : 'ENGLISH'}.
    The user is currently working out. `;

    if (contextExercise) {
      prompt += `The user is currently performing: ${contextExercise.name}. 
      Context about this exercise: ${contextExercise.description}. `;
    }

    prompt += `\nUser Question: ${question}`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "I couldn't generate a response. Keep pushing!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Coach is currently unavailable (Network Error). Focus on your form!";
  }
};
