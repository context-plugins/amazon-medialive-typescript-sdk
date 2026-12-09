import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Authentication scheme to use when connecting with CDN */
export const AuthenticationScheme = {
  Akamai: "AKAMAI",
  Common: "COMMON",
} as const;
export type AuthenticationScheme =
  | (typeof AuthenticationScheme)[keyof typeof AuthenticationScheme]
  | (string & {});

export const authenticationSchemeSchema: EnumSchema<AuthenticationScheme> =
  s.enumOf<AuthenticationScheme>(AuthenticationScheme);
