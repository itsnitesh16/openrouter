import jwt from "@elysiajs/jwt";
import Elysia, { status } from "elysia";
import { Payments } from "./service";
import { PaymentsModel } from "./model";

export const app = new Elysia({ prefix: "payments" })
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

    return { userId: decoded.userId as string }
  })
  .post("/onramp", async ({ userId, status }) => {
    try {
      const credits = await Payments.onramp({ userId: Number(userId) })

      return {
        message: "Onramp successful" as const,
        credits
      }
    } catch (error) {
      return status(411, {
        message: "Onramp failed" as const
      })
    }
  }, {
    response: {
      200: PaymentsModel.onrampResponse,
      411: PaymentsModel.onrampInvalid,
    }
  })