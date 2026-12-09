import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputDeviceMediaConnectSettings = {
  /** The ARN of the MediaConnect flow. */
  flowArn?: string;
  /** The ARN for the role that MediaLive assumes to access the attached flow and secret. */
  roleArn?: string;
  /** The ARN of the secret used to encrypt the stream. */
  secretArn?: string;
  /** The name of the MediaConnect flow source. */
  sourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputDeviceMediaConnectSettingsSchema: Schema<InputDeviceMediaConnectSettings> =
  s.object<InputDeviceMediaConnectSettings>(
    {
      flowArn: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      secretArn: s.optional(s.string()),
      sourceName: s.optional(s.string()),
      _keysMap: {
        flowArn: "FlowArn",
        roleArn: "RoleArn",
        secretArn: "SecretArn",
        sourceName: "SourceName",
      },
    },
    { additionalProperties: s.json() },
  );
