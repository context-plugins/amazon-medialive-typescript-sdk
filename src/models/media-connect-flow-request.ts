import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MediaConnectFlowRequest = {
  /** The ARN of the MediaConnect Flow that you want to use as a source. */
  flowArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaConnectFlowRequestSchema: Schema<MediaConnectFlowRequest> =
  s.object<MediaConnectFlowRequest>(
    {
      flowArn: s.optional(s.string()),
      _keysMap: {
        flowArn: "FlowArn",
      },
    },
    { additionalProperties: s.json() },
  );
