import { status } from 'elysia'
import type { AuthModel } from './model'
import { prisma } from "db"


export abstract class Auth {
  static async signUp({ email, password }: AuthModel.signUpBody) {
    const user = await prisma.user.create({
      data: {
        email,
        password: await Bun.password.hash(password)
      }
    })
    return user.id.toString()
  }

  static async signIn({ email, password }: AuthModel.signInBody) {
    const user = await prisma.user.findFirst({
      where: {
        email
      }
    })

    if (!user) {
      return { correctCredentials: false }
    }

    if (!await Bun.password.verify(password, user.password)) {
      return { correctCredentials: false }
    }

    return { correctCredentials: true, userId: user.id.toString() }

  }


  static async getUserDetails({ userId }: { userId: number }) {
    const userDetails = await prisma.user.findFirst({
      where: {
        id: userId
      },
      select: {
        credits: true
      }
    })

    return userDetails
  }
}