import { t } from "elysia";

export namespace PaymentsModel {
  export const onrampResponse = t.Object({
    message: t.Literal("Onramp successful"),
    credits: t.Number(),
  })

  export type onrampResponse = typeof onrampResponse.static

  export const onrampInvalid = t.Object({
    message: t.Literal("Onramp failed")
  })

  export type onrampInvalid = typeof onrampInvalid.static
}