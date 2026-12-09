import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to send, send stream manifest so publishing point doesn't start until all streams start.
 */
export const StreamManifestBehavior = {
  DoNotSend: "DO_NOT_SEND",
  Send: "SEND",
} as const;
export type StreamManifestBehavior =
  | (typeof StreamManifestBehavior)[keyof typeof StreamManifestBehavior]
  | (string & {});

export const streamManifestBehaviorSchema: EnumSchema<StreamManifestBehavior> =
  s.enumOf<StreamManifestBehavior>(StreamManifestBehavior);
