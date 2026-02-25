import Elysia from "elysia";
import { ModelsModel } from "./model";
import { Models } from "./service";

export const app = new Elysia({ prefix: "models" })
  .get("/", async () => {
    const models = await Models.getModels();
    return {
      models
    }
  }, {
    response: {
      200: ModelsModel.getModelsResponse
    }
  })
  .get("/providers", async () => {
    const providers = await Models.getProviders()
    return {
      providers
    }
  }, {
    response: {
      200: ModelsModel.getProvidersResponse
    }
  })

  .get("/:id/providers", async ({ params: { id } }) => {
    const providers = await Models.getModelProviders({ modelId: Number(id) })
    return {
      providers
    }
  }, {
    response: {
      200: ModelsModel.getModelProvidersResponse
    }
  })