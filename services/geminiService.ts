
import { GoogleGenAI, Type } from "@google/genai";
import { Blueprint, UserExpertise, FocusArea } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateBlueprint = async (
  expertise: UserExpertise,
  focus: FocusArea,
  language: string = "English"
): Promise<Blueprint> => {
  const modelName = 'gemini-3-flash-preview';
  
  const prompt = `Create a comprehensive, step-by-step AI learning blueprint for a user with ${expertise} level expertise, focusing specifically on ${focus}.
  The response must be in ${language}. 
  Provide a logical progression of stages, each with specific topics to master, a hands-on project idea, and high-quality educational resources (real or generalized high-authority platforms like Coursera, Kaggle, fast.ai, etc.).`;

  const response = await ai.models.generateContent({
    model: modelName,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          overview: { type: Type.STRING },
          difficulty: { type: Type.STRING },
          focusArea: { type: Type.STRING },
          totalDuration: { type: Type.STRING },
          stages: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                topics: { type: Type.ARRAY, items: { type: Type.STRING } },
                projectIdea: { type: Type.STRING },
                estimatedWeeks: { type: Type.NUMBER },
                resources: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      url: { type: Type.STRING },
                      type: { type: Type.STRING, enum: ['video', 'article', 'course', 'book', 'repo'] }
                    },
                    required: ['name', 'url', 'type']
                  }
                }
              },
              required: ['id', 'title', 'description', 'topics', 'projectIdea', 'resources', 'estimatedWeeks']
            }
          }
        },
        required: ['title', 'overview', 'difficulty', 'focusArea', 'totalDuration', 'stages']
      }
    }
  });

  try {
    const data = JSON.parse(response.text || '{}');
    return data as Blueprint;
  } catch (error) {
    console.error("Failed to parse blueprint JSON:", error);
    throw new Error("Invalid response format from AI");
  }
};
