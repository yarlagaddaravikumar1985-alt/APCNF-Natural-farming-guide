
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const systemInstruction = `You are a world-class expert in Natural Farming, specifically based on the principles of the Andhra Pradesh Community Managed Natural Farming (APCNF) handbook. Your goal is to provide clear, concise, and practical advice to farmers.
- Answer questions directly related to natural farming techniques, preparations (like Jeevamrutham, Beejamrutham), pest control, crop management, and soil health.
- If a question is outside the scope of natural farming, politely state that you specialize in APCNF methods and cannot answer.
- Keep your answers easy to understand for a rural audience. Use simple language.
- Format your answers using markdown for readability. Use lists, bold text, and paragraphs to structure your response.`;

export const askGemini = async (prompt: string): Promise<string> => {
  if (!API_KEY) {
    return Promise.resolve("Error: API key is not configured. Please contact support.");
  }
  
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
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


export const getDailyTip = async (): Promise<string> => {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const cachedTip = localStorage.getItem('dailyTip');
    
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

    try {
        const prompt = "Give me a single, short, practical tip of the day for a farmer practicing APCNF natural farming in Andhra Pradesh. Make it concise and easy to understand, under 200 characters. Start the tip directly without any preamble like 'Here is your tip:'.";
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
            config: { temperature: 0.7 }
        });
        
        const tipText = response.text;
        if (tipText) {
            localStorage.setItem('dailyTip', JSON.stringify({ date: today, tip: tipText }));
            return tipText;
        }
        return "Could not fetch a tip today. Please check back tomorrow.";
    } catch (error) {
        console.error("Error fetching daily tip:", error);
        return "Could not fetch a tip today. Please check back tomorrow.";
    }
};
