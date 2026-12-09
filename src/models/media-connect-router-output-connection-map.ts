import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MediaConnectRouterOutputConnectionMap = {
  /** The ARN of the MediaConnect Router Input connected to pipeline 0. */
  pipeline0?: string;
  /** The ARN of the MediaConnect Router Input connected to pipeline 1. */
  pipeline1?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaConnectRouterOutputConnectionMapSchema: Schema<MediaConnectRouterOutputConnectionMap> =
  s.object<MediaConnectRouterOutputConnectionMap>(
    {
      pipeline0: s.optional(s.string()),
      pipeline1: s.optional(s.string()),
      _keysMap: {
        pipeline0: "Pipeline0",
        pipeline1: "Pipeline1",
      },
    },
    { additionalProperties: s.json() },
  );
