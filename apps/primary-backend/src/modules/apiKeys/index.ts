import jwt from "@elysiajs/jwt"
import { Elysia, status } from "elysia"
import { ApiKey } from "./service"
import { ApiKeyModel } from "./model"


export const app = new Elysia({ prefix: "api-keys" })
  .use(
    jwt({
      name: "jwt",
      secret: process.env.JWT_SECRET!,
    })
  )
  .resolve(async ({ cookie: { auth }, status, jwt }) => {
    if (!auth) {
      return status(401)
    }
    const decoded = await jwt.verify(auth.value as string)

    if (!decoded || !decoded.userId) {
      return status(401)
    }

    return {
      userId: decoded.userId as string
    }
  })
  .post("/", async ({ userId, body }) => {
    const { apiKey, id } = await ApiKey.createApiKey({ name: body.name, userId: Number(userId) })

    return {
      id,
      apiKey
    }
  }, {
    body: ApiKeyModel.createApiKeyBody,
    response: {
      200: ApiKeyModel.createApiKeyResponse
    }
  })
  .get("/", async ({ userId }) => {
    const apiKeys = await ApiKey.getApiKeys({ userId: Number(userId) })
    return {
      apiKeys
    }
  }, {
    response: {
      200: ApiKeyModel.getApiKeysResponse
    }
  })
  .put("/", async ({ userId, body, status }) => {

    try {
      await ApiKey.updateApiKey({ userId: Number(userId), apiKeyId: Number(body.id), disabled: body.disabled })
      return {
        message: "Updated api key successfully"
      }
    } catch (error) {
      return status(411, {
        message: "Updating api key unsuccessfull"
      })

    }
  }, {
    body: ApiKeyModel.updateApiKeyBody,
    response: {
      200: ApiKeyModel.updateApiKeyResponse,
      411: ApiKeyModel.updateApiKeyInvalid
    }
  })
  .delete("/:id", async ({ params: { id }, userId, status }) => {
    try {
      await ApiKey.deleteApiKey({ apiKeyId: Number(id), userId: Number(userId) })
      return {
        message: "Api key deleted successfully"
      }
    } catch (error) {
      return status(411, {
        message: "Api key deleted unsuccessfull"
      })
    }
  }, {
    response: {
      200: ApiKeyModel.deleteApiKeyResponse,
      411: ApiKeyModel.deleteApiKeyInvalid,
    }
  })