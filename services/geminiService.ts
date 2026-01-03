import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiClient;
};

export const generateWritingAssistance = async (
  currentText: string,
  instruction: string
): Promise<string> => {
  try {
    const ai = getAiClient();
    const model = "gemini-3-flash-preview";

    const prompt = `
      You are a helpful writing assistant.
      The user is writing a text. 
      Current text content: "${currentText}"
      
      User Instruction: ${instruction}
      
      Please provide a continuation, correction, or elaboration based on the instruction. 
      Return ONLY the text to be added or replaced. Keep formatting minimal.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate text suggestions.");
  }
};