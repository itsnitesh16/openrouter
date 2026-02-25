import { t } from "elysia"


export namespace ApiKeyModel {
  export const createApiKeyBody = t.Object({
    name: t.String()
  })

  export type createApiKeyBody = typeof createApiKeyBody.static

  export const createApiKeyResponse = t.Object({
    id: t.String(),
    apiKey: t.String(),
  })

  export type createApiKeyResponse = typeof createApiKeyResponse.static

  export const updateApiKeyBody = t.Object({
    id: t.String(),
    disabled: t.Boolean(),
  })

  export type updateApiKeyBody = typeof updateApiKeyBody.static

  export const updateApiKeyResponse = t.Object({
    message: t.Literal("Updated api key successfully")
  })

  export type updateApiKeyResponse = typeof updateApiKeyResponse.static

  export const updateApiKeyInvalid = t.Object({
    message: t.Literal("Updating api key unsuccessfull")
  })

  export type updateApiKeyInvalid = typeof updateApiKeyInvalid.static

  export const getApiKeysResponse = t.Object({
    apiKeys: t.Array(t.Object({
      id: t.String(),
      name: t.String(),
      apiKey: t.String(),
      disabled: t.Boolean(),
      lastUsed: t.Nullable(t.Date()),
      creditsConsumed: t.Number(),
    }))
  })

  export type getApiKeysResponse = typeof getApiKeysResponse.static

  export const deleteApiKeyResponse = t.Object({
    message: t.Literal("Api key deleted successfully")
  })

  export type deleteApiKeyResponse = typeof deleteApiKeyResponse.static

  export const deleteApiKeyInvalid = t.Object({
    message: t.Literal("Api key deleted unsuccessfull")
  })

  export type deleteApiKeyInvalid = typeof deleteApiKeyInvalid.static

}