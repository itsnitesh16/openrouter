import { Elysia } from "elysia";
import { app as authApp } from "./modules/auth"
import { app as apiKeyApp } from "./modules/apiKeys"
import { app as modelsApp } from "./modules/models"
import { app as paymentsApp } from "./modules/payments"


export const app = new Elysia()
  .use(authApp)
  .use(apiKeyApp)
  .use(modelsApp)
  .use(paymentsApp)


export type App = typeof app



/*

  auth => signup, signin
  api => create api key, get api key, delete api key, disable api key
  model => get all the supported models, their pricing etc, 
  payment => rzp/stripe
  
*/