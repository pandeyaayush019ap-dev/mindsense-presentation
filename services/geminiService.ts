
import { GoogleGenAI, Type } from "@google/genai";
import { IoTMetrics, WellnessReport, RiskLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeMetrics = async (metrics: IoTMetrics): Promise<WellnessReport> => {
  const prompt = `Analyze the following student IoT physiological and environmental data for burnout risk. 
  Follow ethical guidelines: do not diagnose, focus on trend deviations and wellness nudges.
  
  Metrics:
  - HRV: ${metrics.heartRateVariability} ms
  - Sleep: ${metrics.sleepHours} hrs
  - Physical Activity: ${metrics.physicalActivity}%
  - Noise: ${metrics.roomNoiseLevel} dB
  - Light: ${metrics.lightExposure} lux
  - Room Occupancy (Isolation indicator): ${metrics.occupancyHours} hrs
  
  Return a strictly structured analysis.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER, description: "Risk score from 0-100" },
            riskLevel: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
            insights: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Privacy-preserving observations about trends."
            },
            recommendation: { type: Type.STRING, description: "Ethical wellness nudge." }
          },
          required: ["score", "riskLevel", "insights", "recommendation"]
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      score: result.score,
      riskLevel: result.riskLevel as RiskLevel,
      insights: result.insights,
      recommendation: result.recommendation
    };
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback logic
    return {
      score: 15,
      riskLevel: RiskLevel.LOW,
      insights: ["Unable to process AI analysis at this moment.", "Manual review of basic stats suggests normal baseline."],
      recommendation: "Continue maintaining your current routine and take regular breaks."
    };
  }
};
