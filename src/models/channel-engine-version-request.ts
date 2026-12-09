import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChannelEngineVersionRequest = {
  /**
   * The build identifier of the engine version to use for this channel. Specify 'DEFAULT' to reset
   * to the default version.
   */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelEngineVersionRequestSchema: Schema<ChannelEngineVersionRequest> =
  s.object<ChannelEngineVersionRequest>(
    {
      version: s.optional(s.string()),
      _keysMap: {
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
