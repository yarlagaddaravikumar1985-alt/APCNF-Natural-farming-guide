
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import type { ImagePart, Language } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const askGemini = async (prompt: string, image: ImagePart | null = null, language: Language): Promise<string> => {
  if (!API_KEY) {
    return Promise.resolve("Error: API key is not configured. Please contact support.");
  }

  const languageMap: Record<Language, string> = {
    en: 'English',
    te: 'Telugu',
    hi: 'Hindi',
  };
  const responseLanguage = languageMap[language] || 'English';
  
  const systemInstruction = `You are a world-class expert in Natural Farming. Your goal is to provide clear, concise, and practical advice to farmers.
- Your response MUST be in ${responseLanguage}.
- Answer questions directly related to natural farming techniques, preparations (like Jeevamrutham, Beejamrutham), pest control, crop management, and soil health.
- If an image is provided, identify any plants, pests, or diseases visible and provide relevant advice based on Natural Farming principles.
- If a question is outside the scope of natural farming, politely state that you specialize in Natural Farming methods and cannot answer.
- Keep your answers easy to understand for a rural audience. Use simple language.
- Format your answers using markdown for readability. Use lists, bold text, and paragraphs to structure your response.`;
  
  try {
    let requestContents;
    if (image) {
      const imagePart = { inlineData: { mimeType: image.mimeType, data: image.data } };
      // If the prompt is empty but an image is present, use a default prompt.
      const textPart = { text: prompt || "What is in this image? Please identify any plants, pests, or diseases and provide advice." };
      requestContents = { parts: [textPart, imagePart] };
    } else {
      requestContents = prompt; // Simple text request
    }

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: requestContents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.5,
      }
    });
    
    const text = response.text;
    if (text) {
      return text;
    } else {
      return "I'm sorry, I couldn't generate a response. Please try again.";
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "There was an error communicating with the AI expert. Please check your connection and try again.";
  }
};


export const getDailyTip = async (language: Language): Promise<string> => {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const cacheKey = `dailyTip_${language}`;
    const cachedTip = localStorage.getItem(cacheKey);
    
    if (cachedTip) {
        const { date, tip } = JSON.parse(cachedTip);
        if (date === today) {
            return tip;
        }
    }

    if (!navigator.onLine) {
        return "You are offline. Connect to the internet to get a new tip.";
    }

    if (!API_KEY) {
        return "API key not configured. Cannot fetch daily tip.";
    }
    
    const languageMap: Record<Language, string> = {
        en: 'English',
        te: 'Telugu',
        hi: 'Hindi',
    };
    const responseLanguage = languageMap[language] || 'English';

    try {
        const prompt = `Give me a single, short, practical tip of the day for a farmer practicing Natural Farming in Andhra Pradesh. The tip must be in ${responseLanguage}. Make it concise and easy to understand, under 200 characters. Start the tip directly without any preamble like 'Here is your tip:'.`;
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
            config: { temperature: 0.7 }
        });
        
        const tipText = response.text;
        if (tipText) {
            localStorage.setItem(cacheKey, JSON.stringify({ date: today, tip: tipText }));
            return tipText;
        }
        return "Could not fetch a tip today. Please check back tomorrow.";
    } catch (error) {
        console.error("Error fetching daily tip:", error);
        return "Could not fetch a tip today. Please check back tomorrow.";
    }
};
