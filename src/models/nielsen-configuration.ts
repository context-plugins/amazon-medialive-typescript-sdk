import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nielsenPcmToId3TaggingSchema, type NielsenPcmToId3Tagging } from "./nielsen-pcm-to-id3-tagging.js";

export type NielsenConfiguration = {
  /** Enter the Distributor ID assigned to your organization by Nielsen. */
  distributorId?: string;
  /** Enables Nielsen PCM to ID3 tagging */
  nielsenPcmToId3Tagging?: NielsenPcmToId3Tagging;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nielsenConfigurationSchema: Schema<NielsenConfiguration> = s.object<NielsenConfiguration>(
  {
    distributorId: s.optional(s.string()),
    nielsenPcmToId3Tagging: s.optional(s.lazy(() => nielsenPcmToId3TaggingSchema)),
    _keysMap: {
      distributorId: "DistributorId",
      nielsenPcmToId3Tagging: "NielsenPcmToId3Tagging",
    },
  },
  { additionalProperties: s.json() },
);
