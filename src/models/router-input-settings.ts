import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionTypeRouterInputSettingsSchema,
  type EncryptionTypeRouterInputSettings,
} from "./encryption-type-router-input-settings.js";
import { routerDestinationSchema, type RouterDestination } from "./router-destination.js";

export type RouterInputSettings = {
  /** MediaConnect Router destinations associated with the MediaLive Input. */
  destinations?: RouterDestination[];
  encryptionType?: EncryptionTypeRouterInputSettings;
  /** ARN of the secret used to encrypt this input. */
  secretArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerInputSettingsSchema: Schema<RouterInputSettings> = s.object<RouterInputSettings>(
  {
    destinations: s.optional(s.array(s.lazy(() => routerDestinationSchema))),
    encryptionType: s.optional(s.lazy(() => encryptionTypeRouterInputSettingsSchema)),
    secretArn: s.optional(s.string()),
    _keysMap: {
      destinations: "Destinations",
      encryptionType: "EncryptionType",
      secretArn: "SecretArn",
    },
  },
  { additionalProperties: s.json() },
);
