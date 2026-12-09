import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChannelEngineVersionResponse = {
  /** The UTC time when the version expires. */
  expirationDate?: Date;
  /** The build identifier for this version of the channel version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelEngineVersionResponseSchema: Schema<ChannelEngineVersionResponse> =
  s.object<ChannelEngineVersionResponse>(
    {
      expirationDate: s.optional(s.dateTime()),
      version: s.optional(s.string()),
      _keysMap: {
        expirationDate: "ExpirationDate",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
