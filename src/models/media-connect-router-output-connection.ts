import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MediaConnectRouterOutputConnection = {
  /** The ARN of the MediaConnect Router Input connected to this pipeline. */
  routerInputArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaConnectRouterOutputConnectionSchema: Schema<MediaConnectRouterOutputConnection> =
  s.object<MediaConnectRouterOutputConnection>(
    {
      routerInputArn: s.optional(s.string()),
      _keysMap: {
        routerInputArn: "RouterInputArn",
      },
    },
    { additionalProperties: s.json() },
  );
