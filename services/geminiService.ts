
import { GoogleGenAI, Type } from "@google/genai";
import { AppInfo } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const appSchema = {
  type: Type.OBJECT,
  properties: {
    name: {
      type: Type.STRING,
      description: 'The name of the application.'
    },
    description: {
      type: Type.STRING,
      description: 'A short, compelling description of the app (max 20 words).'
    },
    icon: {
      type: Type.STRING,
      description: 'A single, relevant emoji to represent the app.'
    },
    price: {
      type: Type.NUMBER,
      description: 'The price of the app, between 5 and 100.'
    },
    category: {
      type: Type.STRING,
      description: "The app's category (e.g., 'Productivity', 'Design', 'Utilities', 'Games')."
    }
  },
  required: ['name', 'description', 'icon', 'price', 'category']
};

export async function generateAppsData(): Promise<Omit<AppInfo, 'id'>[]> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Generate a list of 8 fictional but realistic-sounding software applications for various platforms (Desktop, Mobile). Provide a name, a short compelling description (max 20 words), a relevant emoji for the icon, a price between 5 and 100, and a category (e.g., 'Productivity', 'Design', 'Utilities', 'Games').",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: appSchema
        },
      }
    });

    const jsonText = response.text.trim();
    const generatedApps = JSON.parse(jsonText);

    if (!Array.isArray(generatedApps)) {
      throw new Error("API did not return an array of apps.");
    }

    return generatedApps;
  } catch (error) {
    console.error("Error generating app data with Gemini:", error);
    throw new Error("Failed to fetch app data from the AI service. Please ensure your API key is configured correctly.");
  }
}
