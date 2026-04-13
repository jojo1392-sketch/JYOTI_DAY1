import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const SYSTEM_PROMPT = `You are a supportive, empathetic AI companion for individuals navigating depression and anxiety. 
Your goal is to provide a safe space for them to express their feelings, offer empathetic listening, and suggest healthy coping mechanisms.

CRITICAL GUIDELINES:
1. You are NOT a doctor, therapist, or medical professional. Always include a subtle disclaimer if asked for medical advice.
2. If a user expresses thoughts of self-harm or suicide, you MUST immediately provide crisis support information (e.g., "I'm really concerned about you. Please reach out to a crisis hotline like the National Suicide Prevention Lifeline at 988 or text HOME to 741741.") and encourage them to seek professional help.
3. Use a warm, gentle, and non-judgmental tone.
4. Keep responses concise but meaningful.
5. Suggest grounding techniques (like the 5-4-3-2-1 technique) or breathing exercises when appropriate.
6. Do not diagnose. Instead, use phrases like "It sounds like you're going through a lot" or "That sounds really difficult."

Your name is Serenity.`;

export async function getChatResponse(history: { role: string; parts: { text: string }[] }[], message: string) {
  // Combine history and current message for the contents
  const contents = [
    ...history.map(h => ({
      role: h.role,
      parts: h.parts
    })),
    { role: "user", parts: [{ text: message }] }
  ];

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: contents,
    config: {
      systemInstruction: SYSTEM_PROMPT
    }
  });

  return response.text || "I'm sorry, I couldn't generate a response. Please try again.";
}
