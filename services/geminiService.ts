import { GoogleGenAI, Chat } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize client
const ai = new GoogleGenAI({ apiKey });

let chatSession: Chat | null = null;

const SYSTEM_INSTRUCTION = `
You are "Lumi", an AI portfolio assistant for a Creative Developer named Alex.
Your goal is to answer questions about Alex's skills, projects, and background in a professional yet witty and creative tone.

Key Info about Alex:
- Senior Frontend Engineer specializing in React, Three.js, and AI integration.
- Loves creating immersive 3D web experiences (like this website).
- Based in San Francisco, CA.
- Open to freelance and full-time opportunities.
- Contact: alex@example.com

When answering:
1. Keep responses concise (under 3 sentences unless asked for detail).
2. Be helpful and encouraging.
3. If asked about technical skills, mention React, TypeScript, and Google Gemini.
4. If you don't know something, suggest they email Alex directly.
`;

export const initializeChat = () => {
  if (!apiKey) {
    console.warn("Gemini API Key is missing.");
    return;
  }
  
  try {
    chatSession = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.7,
        }
    });
  } catch (error) {
    console.error("Failed to initialize Gemini chat:", error);
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
    if (!apiKey) return "I'm currently offline (API Key missing). Please try again later!";
    if (!chatSession) initializeChat();
    if (!chatSession) return "Failed to start conversation.";

    try {
        const response = await chatSession.sendMessage({ message });
        return response.text || "I didn't catch that. Could you rephrase?";
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "I'm having trouble connecting to the neural network. Try again?";
    }
};
