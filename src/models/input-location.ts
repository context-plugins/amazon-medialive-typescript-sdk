import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputLocation = {
  /** key used to extract the password from EC2 Parameter store */
  passwordParam?: string;
  /**
   * Uniform Resource Identifier - This should be a path to a file accessible to the Live system
   * (eg. a http:// URI) depending on the output type. For example, a RTMP destination should have a
   * uri simliar to: "rtmp://fmsserver/live".
   */
  uri: string;
  /** Documentation update needed */
  username?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputLocationSchema: Schema<InputLocation> = s.object<InputLocation>(
  {
    passwordParam: s.optional(s.string()),
    uri: s.string(),
    username: s.optional(s.string()),
    _keysMap: {
      passwordParam: "PasswordParam",
      uri: "Uri",
      username: "Username",
    },
  },
  { additionalProperties: s.json() },
);
