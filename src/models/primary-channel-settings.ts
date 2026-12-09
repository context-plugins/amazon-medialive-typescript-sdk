import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linkedChannelTypeVariantNbyxotSchema,
  type LinkedChannelTypeVariantNbyxot,
} from "./linked-channel-type-variant-nbyxot.js";

export type PrimaryChannelSettings = {
  /** Specifies this as a primary channel */
  linkedChannelType?: LinkedChannelTypeVariantNbyxot;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const primaryChannelSettingsSchema: Schema<PrimaryChannelSettings> = s.object<PrimaryChannelSettings>(
  {
    linkedChannelType: s.optional(s.lazy(() => linkedChannelTypeVariantNbyxotSchema)),
    _keysMap: {
      linkedChannelType: "LinkedChannelType",
    },
  },
  { additionalProperties: s.json() },
);
