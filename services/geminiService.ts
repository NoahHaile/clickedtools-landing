import { GoogleGenAI, Chat } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

let chatSession: Chat | null = null;

/**
 * Initializes or retrieves the existing chat session.
 * Uses a singleton pattern to maintain conversation history.
 */
const getChatSession = (): Chat => {
  if (chatSession) return chatSession;

  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("ClickedTools: API_KEY is missing. Chat functionality is disabled.");
  }

  const ai = new GoogleGenAI({ apiKey: apiKey || '' });
  chatSession = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    },
  });
  return chatSession;
};

/**
 * Sends a message to the Gemini model and returns the text response.
 * Handles errors gracefully with user-friendly fallback messages.
 */
export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = getChatSession();
    const result = await chat.sendMessage({ message });
    return result.text || "I'm sorry, I couldn't process that request right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Reset session on critical error to allow recovery
    chatSession = null;
    return "I'm having a bit of a technical hiccup. Could you try asking that again, or maybe book a direct call?";
  }
};