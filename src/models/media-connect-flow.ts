import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MediaConnectFlow = {
  /** The unique ARN of the MediaConnect Flow being used as a source. */
  flowArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaConnectFlowSchema: Schema<MediaConnectFlow> = s.object<MediaConnectFlow>(
  {
    flowArn: s.optional(s.string()),
    _keysMap: {
      flowArn: "FlowArn",
    },
  },
  { additionalProperties: s.json() },
);
