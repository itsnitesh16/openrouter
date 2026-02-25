import { Messages } from "../types";

export type LlmResponse = {
  completions: {
    choices: {
      message: {
        content: string
      }
    }[]
  },
  inputTokensConsumed: number,
  outputTokensConsumed: number,
}

export class BaseLlms {
  static async chat({ model, messages }: { model: string, messages: Messages }): Promise<LlmResponse> {
    throw new Error("Not implemented chat function")
  }
}