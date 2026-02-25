// Model define the data structure and validation for the request and response
import { t } from 'elysia'

export namespace AuthModel {
	// Define a DTO for Elysia validation
	export const signInBody = t.Object({
		email: t.String(),
		password: t.String(),
	})

	// Define it as TypeScript type
	export type signInBody = typeof signInBody.static

	// Repeat for other models
	export const signInResponse = t.Object({
		message: t.Literal("Signed in correctly"),
	})

	export type signInResponse = typeof signInResponse.static

	export const signUpBody = t.Object({
		email: t.String(),
		password: t.String(),
	})

	// Define it as TypeScript type
	export type signUpBody = typeof signUpBody.static

	// Repeat for other models
	export const signUpResponse = t.Object({
		id: t.String(),
	})

	export type signUpResponse = typeof signUpResponse.static

	export const signInInvalid = t.Object({
		message: t.Literal('Error while signin in')
	})
	export type signInInvalid = typeof signInInvalid.static
	export const signUpInvalid = t.Object({
		message: t.Literal('Error while signin up')
	})
	export type signUpInvalid = typeof signUpInvalid.static


	export const userDetailsResponse = t.Object({
		credits: t.Number()
	})

	export type userDetailsResponse = typeof userDetailsResponse.static

	export const userDetailsInvalid = t.Object({
		message: t.Literal("Error while fetching user details")
	})

	export type userDetailsInvalid = typeof userDetailsInvalid.static
}