import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultiplexMediaConnectOutputDestinationSettings = {
  /** The MediaConnect entitlement ARN available as a Flow source. */
  entitlementArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiplexMediaConnectOutputDestinationSettingsSchema: Schema<MultiplexMediaConnectOutputDestinationSettings> =
  s.object<MultiplexMediaConnectOutputDestinationSettings>(
    {
      entitlementArn: s.optional(s.string()),
      _keysMap: {
        entitlementArn: "EntitlementArn",
      },
    },
    { additionalProperties: s.json() },
  );
