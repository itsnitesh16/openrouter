import { Messages } from "../types";
import { BaseLlms, LlmResponse } from "./base";

import OpenAI from "openai";
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});


export class OpenAi extends BaseLlms {
  static async chat({ model, messages }: { model: string, messages: Messages }): Promise<LlmResponse> {
    const response = await client.responses.create({
      model: model,
      input: messages.map((message) => ({
        role: message.role,
        content: message.content,
      }))
    });

    return {
      completions: {
        choices: [
          {
            message: {
              content: response.output_text
            }
          }
        ]
      },
      inputTokensConsumed: response.usage?.input_tokens!,
      outputTokensConsumed: response.usage?.output_tokens!
    }

  }
}