import { GoogleGenerativeAI } from '@google/genai';

const API_KEY = (import.meta as any).env?.VITE_GEMINI_API_KEY || '';

const genAI = new GoogleGenerativeAI(API_KEY);

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
}

export async function sendMessage(
  messages: ChatMessage[],
  onChunk?: (text: string) => void
): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash',
      systemInstruction: `Eres un asistente de IA avanzado y útil. Respondes de manera clara, concisa y amigable.`
    });

    const chatHistory = messages
      .map(m => ({
        role: m.role === 'user' ? 'user' as const : 'model' as const,
        parts: [{ text: m.content }]
      }));

    const chat = model.startChat({
      history: chatHistory.slice(0, -1),
      generationConfig: {
        temperature: 0.9,
        maxOutputTokens: 2048,
      }
    });

    const lastMessage = messages[messages.length - 1];
    
    if (onChunk) {
      const result = await chat.sendMessage(lastMessage.content);
      const response = result.response;
      const fullResponse = response.text();
      onChunk(fullResponse);
      return fullResponse;
    } else {
      const result = await chat.sendMessage(lastMessage.content);
      return result.response.text();
    }
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error('Error al conectar con Gemini. Por favor, verifica tu conexión.');
  }
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}
