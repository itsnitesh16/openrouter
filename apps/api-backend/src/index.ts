import { Elysia, t } from "elysia";
import { bearer } from "@elysiajs/bearer"
import { Conversation } from "./types";
import { Gemini } from "./llms/Gemini";
import { OpenAi } from "./llms/OpenAi";
import { Claude } from "./llms/Claude";
import { prisma } from "db"
import { LlmResponse } from "./llms/base";

const app = new Elysia()
  .use(bearer())
  .post("/api/v1/chat/completions", async ({ status, bearer: apiKey, body }) => {
    const model = body.model
    const [_companyName, providerModelName] = model.split("/")

    const apiKeyDb = await prisma.apiKey.findFirst({
      where: {
        apiKey,
        disabled: false,
        deleted: false,
      },
      select: {
        user: true
      }
    })

    if (!apiKeyDb) {
      return status(403, {
        message: "Invalid api key"
      })
    }

    if (apiKeyDb.user.credits <= 0) {
      return status(403, {
        message: "You don't have enough credits in you db"
      })
    }

    const modelDb = await prisma.model.findFirst({
      where: {
        slug: model
      },
    })

    if (!modelDb) {
      return status(403, {
        message: "This is an invalid model, we don't support"
      })
    }

    const providers = await prisma.modelProviderMapping.findMany({
      where: {
        modelId: modelDb.id
      },
      include: {
        provider: true
      }
    })

    const provider = providers[Math.floor(Math.random() * providers.length)]

    let response: LlmResponse | null = null

    if (provider.provider.name === "Google API") {
      response = await Gemini.chat({ model: providerModelName, messages: body.messages })
    }
    if (provider.provider.name === "Google Vertex") {
      response = await Gemini.chat({ model: providerModelName, messages: body.messages })
    }
    if (provider.provider.name === "OpenAI") {
      response = await OpenAi.chat({ model: providerModelName, messages: body.messages })
    }
    if (provider.provider.name === "Claude API") {
      response = await Claude.chat({ model: providerModelName, messages: body.messages })
    }

    if (!response) {
      return status(403, {
        message: "No provider found for this model"
      })
    }

    const creditsUsed = (response.inputTokensConsumed * provider.inputTokenCost + response.outputTokensConsumed * provider.outputTokenCost) / 100

    await prisma.$transaction([
      prisma.user.update({
        where: {
          id: apiKeyDb.user.id
        },
        data: {
          credits: {
            decrement: creditsUsed
          }
        }
      }),
      prisma.apiKey.update({
        where: {
          apiKey
        },
        data: {
          creditsConsumed: {
            increment: creditsUsed
          }
        }
      })
    ])

    return response

    throw new Error("Model not found")
  }, {
    body: Conversation
  })
  .listen(3002);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
