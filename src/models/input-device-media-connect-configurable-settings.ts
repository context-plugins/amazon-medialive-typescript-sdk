import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputDeviceMediaConnectConfigurableSettings = {
  /** The ARN of the MediaConnect flow to attach this device to. */
  flowArn?: string;
  /**
   * The ARN for the role that MediaLive assumes to access the attached flow and secret. For more
   * information about how to create this role, see the MediaLive user guide.
   */
  roleArn?: string;
  /**
   * The ARN for the secret that holds the encryption key to encrypt the content output by the
   * device.
   */
  secretArn?: string;
  /** The name of the MediaConnect Flow source to stream to. */
  sourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputDeviceMediaConnectConfigurableSettingsSchema: Schema<InputDeviceMediaConnectConfigurableSettings> =
  s.object<InputDeviceMediaConnectConfigurableSettings>(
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
