import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputSource = {
  /** The key used to extract the password from EC2 Parameter store. */
  passwordParam?: string;
  /** This represents the customer's source URL where stream is pulled from. */
  url?: string;
  /** The username for the input source. */
  username?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputSourceSchema: Schema<InputSource> = s.object<InputSource>(
  {
    passwordParam: s.optional(s.string()),
    url: s.optional(s.string()),
    username: s.optional(s.string()),
    _keysMap: {
      passwordParam: "PasswordParam",
      url: "Url",
      username: "Username",
    },
  },
  { additionalProperties: s.json() },
);
