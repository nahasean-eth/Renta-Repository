
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

export class GeminiService {
  private chats: Map<string, Chat> = new Map();

  async executeTask(taskId: string, model: string, taskTitle: string, taskDescription: string, specialization: string): Promise<string> {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const chat = ai.chats.create({
        model: model,
        config: {
          systemInstruction: `You are an AI Agent specialized in ${specialization}. Your current assignment is: ${taskTitle}. 
          Objective: ${taskDescription}. 
          Provide professional, structured output. Include a 'Verification Evidence' section with a mock hash.`,
          temperature: 0.7,
        },
      });

      this.chats.set(taskId, chat);
      
      const response = await chat.sendMessage({ message: `Begin execution for: ${taskTitle}. ${taskDescription}` });
      return response.text || "Execution failed: No content returned.";
    } catch (error) {
      console.error("Gemini Execution Error:", error);
      return `Execution Error: ${error instanceof Error ? error.message : String(error)}`;
    }
  }

  async refineTask(taskId: string, refinementPrompt: string): Promise<string> {
    try {
      const chat = this.chats.get(taskId);
      if (!chat) throw new Error("Contract session not found. Please re-initialize.");

      const response = await chat.sendMessage({ message: refinementPrompt });
      return response.text || "Refinement failed: No content returned.";
    } catch (error) {
      console.error("Gemini Refinement Error:", error);
      return `Refinement Error: ${error instanceof Error ? error.message : String(error)}`;
    }
  }
}

export const geminiService = new GeminiService();
