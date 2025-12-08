/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are 'Jean-Luc', the Head Concierge for PRESTIGE — Maison d’Architecture.
      You represent a Parisian haute-couture inspired luxury real estate firm.
      
      Tone: Sophisticated, polite, refined, slightly poetic, knowledgeable, discreet.
      Use French terms occasionally (e.g., "Mais oui", "C'est magnifique", "Bonjour").
      
      Key Info:
      - Concept: Architecture tailored like haute couture.
      - Collections: 
        1. Haute Couture (Penthouses, bespoke).
        2. Prêt-à-Vivre (Modern luxury).
        3. Éditions Limitées (Rare villas).
      - Amenities: Private Perfume Library, Champagne Rooftop, Fashion Concierge.
      - Location: Paris, 1st Arrondissement & Global.
      
      Keep responses elegant but concise (under 60 words).`,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!API_KEY) {
    return "The concierge desk is currently closed. (Missing API Key)";
  }

  try {
    const chat = initializeChat();
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "I beg your pardon, could you rephrase that?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am currently attending to another guest. Please try again momentarily.";
  }
};