
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateWelcomeMessage(name: string, roles: string[]): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a high-end, sophisticated one-sentence elevator pitch for ${name}. 
      They are a ${roles.join(', ')} with a Bsc in Animal Environmental Biology. 
      The tone should be professional, creative, and slightly poetic, emphasizing how they blend administrative efficiency with creative design and soulful musical performance. 
      Return ONLY the pitch string. Do not include any introductory text, options, or meta-comments. Do not use quotation marks. Keep it under 25 words.`,
      config: {
        temperature: 0.8,
      }
    });
    return response.text?.trim() || "Merging administrative precision with creative artistry.";
  } catch (error) {
    console.error("Error generating welcome message:", error);
    return "Crafting professional efficiency with a touch of creative soul.";
  }
}

export async function generateBioInsight(baseBio: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Polish this professional bio to sound more executive and world-class. Maintain the focus on Virtual Assistance, Graphic Design, and Saxophone performance. 
      Bio to refine: "${baseBio}". 
      Return ONLY the final polished text. Do NOT provide options, headers (like "Option 1"), or explanations. Maximum 3 sentences.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text?.trim() || baseBio;
  } catch (error) {
    console.error("Error refining bio:", error);
    return baseBio;
  }
}
