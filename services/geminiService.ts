import { GoogleGenAI, Type } from "@google/genai";
import { SoilData, Alert, RegionalRisk } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCropAdvice = async (soilData: SoilData): Promise<string> => {
  const prompt = `
    As a precision agriculture expert, provide concise, actionable advice for a farmer based on the following real-time soil data.
    Focus on recommendations for fertilizer, irrigation, and potential issues. Format the advice as a short, easy-to-read paragraph.

    Soil Data:
    - Soil Health Score: ${soilData.score}/100
    - Moisture: ${soilData.moisture}%
    - pH: ${soilData.ph}
    - Nitrogen (N): ${soilData.nitrogen} ppm
    - Phosphorus (P): ${soilData.phosphorus} ppm
    - Potassium (K): ${soilData.potassium} ppm
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating crop advice:", error);
    return "Could not generate AI advice at this time. Please check your connection and API key.";
  }
};

export const translateAlerts = async (alerts: Alert[], language: string): Promise<string[]> => {
    const prompt = `
    Translate the 'message' field of each alert object in the following JSON array into ${language}.
    Return a JSON array of strings, where each string is the translated message, in the same order as the input.
    Do not translate the 'title' field.
    
    Input alerts:
    ${JSON.stringify(alerts.map(a => ({ title: a.title, message: a.originalMessage })))}
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.STRING,
                    },
                },
            },
        });

        const jsonStr = response.text.trim();
        const translatedMessages = JSON.parse(jsonStr);

        if (Array.isArray(translatedMessages) && translatedMessages.length === alerts.length) {
            return translatedMessages;
        }
        return alerts.map(a => `Translation failed for: ${a.originalMessage}`);
    } catch (error) {
        console.error("Error translating alerts:", error);
        return alerts.map(a => `Translation to ${language} not available.`);
    }
};

export const generateRegionalAnalysis = async (riskData: RegionalRisk[]): Promise<string> => {
    const prompt = `
    As a policy advisor for an agricultural cooperative, analyze the following regional risk data.
    Provide a concise summary of the highest risk areas and suggest one or two predictive insights or proactive measures for policy-makers.
    Format the output as a brief paragraph.

    Regional Risk Data:
    ${JSON.stringify(riskData, null, 2)}
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating regional analysis:", error);
        return "Could not generate regional analysis. Please try again later.";
    }
};
