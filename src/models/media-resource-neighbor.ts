import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MediaResourceNeighbor = {
  /** The ARN of a resource used in AWS media workflows. */
  arn: string;
  /** The logical name of an AWS media resource. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaResourceNeighborSchema: Schema<MediaResourceNeighbor> = s.object<MediaResourceNeighbor>(
  {
    arn: s.string(),
    name: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
