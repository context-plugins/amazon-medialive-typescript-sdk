import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionTypeVariantFjtjmnSchema,
  type EncryptionTypeVariantFjtjmn,
} from "./encryption-type-variant-fjtjmn.js";
import { routerDestinationSchema, type RouterDestination } from "./router-destination.js";

export type RouterInputSettingsAwsElementalMediaLiveProdApi = {
  /** MediaConnect Router destinations associated with the MediaLive Input. */
  destinations?: RouterDestination[];
  encryptionType?: EncryptionTypeVariantFjtjmn;
  /** ARN of the secret used to encrypt this input. */
  secretArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerInputSettingsAwsElementalMediaLiveProdApiSchema: Schema<RouterInputSettingsAwsElementalMediaLiveProdApi> =
  s.object<RouterInputSettingsAwsElementalMediaLiveProdApi>(
    {
      destinations: s.optional(s.array(s.lazy(() => routerDestinationSchema))),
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
