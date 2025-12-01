import { GoogleGenAI } from "@google/genai";
import { AIResponse } from "../types";

export const generateSceneConcept = async (userPrompt: string): Promise<AIResponse> => {
  // Initialize the client inside the function to ensure process.env is ready and to prevent top-level crashes.
  // Using the API key directly from process.env as per guidelines.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const systemInstruction = `
    Tu es un expert en art génératif (p5.js, WebGL) et traitement du signal audio (Web Audio API).
    Ton rôle est d'aider des créateurs à concevoir des scènes pour "PulseAnime".
    
    L'utilisateur va décrire une ambiance ou une idée visuelle.
    Tu dois générer une réponse structurée en JSON (sans markdown) contenant :
    1. "conceptName": Un nom artistique pour la scène.
    2. "technicalDescription": Une explication technique de comment réaliser l'effet (quelles bandes de fréquences utiliser - basses/médiums/aigus, quel type de géométrie, quels shaders).
    3. "p5PseudoCode": Un court extrait de pseudo-code ou de logique p5.js clé pour réaliser l'effet.

    Réponds toujours en Français.
    Sois créatif, précis et technique.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
      }
    });

    const text = response.text;
    if (!text) throw new Error("Réponse vide de l'IA");

    // Parse JSON
    const parsed = JSON.parse(text) as AIResponse;
    return parsed;

  } catch (error) {
    console.error("Erreur Gemini:", error);
    throw new Error("Impossible de générer le concept. Vérifiez la clé API ou réessayez.");
  }
};