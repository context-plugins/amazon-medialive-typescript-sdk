import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionTypeVariantFjtjmnSchema,
  type EncryptionTypeVariantFjtjmn,
} from "./encryption-type-variant-fjtjmn.js";
import {
  routerDestinationSettingsSchema,
  type RouterDestinationSettings,
} from "./router-destination-settings.js";

export type RouterSettings = {
  /**
   * Destinations for the input from MediaConnect Router. Provide one for a single-pipeline input
   * and two for a standard input.
   */
  destinations?: RouterDestinationSettings[];
  encryptionType?: EncryptionTypeVariantFjtjmn;
  /** ARN of the secret used to encrypt this input. */
  secretArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerSettingsSchema: Schema<RouterSettings> = s.object<RouterSettings>(
  {
    destinations: s.optional(s.array(s.lazy(() => routerDestinationSettingsSchema))),
    encryptionType: s.optional(s.lazy(() => encryptionTypeVariantFjtjmnSchema)),
    secretArn: s.optional(s.string()),
    _keysMap: {
      destinations: "Destinations",
      encryptionType: "EncryptionType",
      secretArn: "SecretArn",
    },
  },
  { additionalProperties: s.json() },
);
