import { Messages } from "../types";
import { BaseLlms, LlmResponse } from "./base";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
})

export class Gemini extends BaseLlms {
  static async chat({ model, messages }: { model: string, messages: Messages; }): Promise<LlmResponse> {

    const response = await ai.models.generateContent({
      model: model,
      contents: messages.map((message) => ({
        text: message.content,
        role: message.role
      }))
    });


    return {
      completions: {
        choices: [{
          message: {
            content: response.text!
          }
        }]
      },
      inputTokensConsumed: response.usageMetadata?.promptTokenCount!,
      outputTokensConsumed: response.usageMetadata?.candidatesTokenCount!
    }
  }
}