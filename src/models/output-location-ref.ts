import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutputLocationRef = {
  destinationRefId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputLocationRefSchema: Schema<OutputLocationRef> = s.object<OutputLocationRef>(
  {
    destinationRefId: s.optional(s.string()),
    _keysMap: {
      destinationRefId: "DestinationRefId",
    },
  },
  { additionalProperties: s.json() },
);
