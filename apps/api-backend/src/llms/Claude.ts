import { TextBlock } from "@anthropic-ai/sdk/resources";
import { Messages } from "../types";
import { BaseLlms, LlmResponse } from "./base";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY // This is the default and can be omitted
});

export class Claude extends BaseLlms {
  static async chat({ model, messages }: { model: string, messages: Messages }): Promise<LlmResponse> {
    const response = await client.messages.create({
      max_tokens: 1024,
      messages: messages.map((message) => ({
        role: message.role,
        content: message.content
      })),
      model: model
    });

    return {
      completions: {
        choices: response.content.map(content=>({
          message: {
            content: (content as TextBlock).text
          }
        }))
      },
      inputTokensConsumed: response.usage?.input_tokens!,
      outputTokensConsumed: response.usage?.output_tokens!
    }

  }
}