import { Elysia } from "elysia"
import { AuthModel } from './model'
import { Auth } from './service'
import { jwt } from '@elysiajs/jwt'


export const app = new Elysia({ prefix: "/auth" })
  .use(
    jwt({
      name: 'jwt',
      secret: process.env.JWT_SECRET!
    })
  )
  .post("/sign-up", async ({ body, status }) => {
    try {
      const userId = await Auth.signUp({ email: body.email, password: body.password })

      return {
        id: userId
      }
    } catch (error) {
      // console.log("Error in sign-up: ", error)
      return status(400, {
        message: "Error while signin up"
      })
    }
  }, {
    body: AuthModel.signUpBody,
    response: {
      200: AuthModel.signUpResponse,
      400: AuthModel.signUpInvalid
    }
  })
  .post("/sign-in", async ({ jwt, body, status, cookie: { auth } }) => {
    try {
      const { correctCredentials, userId } = await Auth.signIn({ email: body.email, password: body.password })

      if (correctCredentials && userId) {
        const value = await jwt.sign({ userId })

        auth.set({
          value,
          httpOnly: true,
          maxAge: 7 * 86400
        })

        return {
          message: "Signed in correctly"
        }
      }

      return status(400, {
        message: "Error while signin in"
      })
    } catch (error) {
      return status(400, {
        message: "Error while signin in"
      })
    }
  }, {
    body: AuthModel.signInBody,
    response: {
      200: AuthModel.signInResponse,
      400: AuthModel.signInInvalid
    }
  })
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
  .get("/profile", async ({ userId, status }) => {
    const userDetails = await Auth.getUserDetails({ userId: Number(userId) })
    if (!userDetails) {
      return status(400, {
        message: "Error while fetching user details"
      })
    }
    return userDetails
  }, {
    response: {
      200: AuthModel.userDetailsResponse,
      400: AuthModel.userDetailsInvalid
    }
  })
