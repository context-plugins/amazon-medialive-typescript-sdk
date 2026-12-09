import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioChannelMappingSchema, type AudioChannelMapping } from "./audio-channel-mapping.js";

export type RemixSettings = {
  /** Mapping of input channels to output channels, with appropriate gain adjustments. */
  channelMappings: AudioChannelMapping[];
  /** Number of input channels to be used. */
  channelsIn?: number;
  /** Number of output channels to be produced. Valid values: 1, 2, 4, 6, 8 */
  channelsOut?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remixSettingsSchema: Schema<RemixSettings> = s.object<RemixSettings>(
  {
    channelMappings: s.array(s.lazy(() => audioChannelMappingSchema)),
    channelsIn: s.optional(s.int()),
    channelsOut: s.optional(s.int()),
    _keysMap: {
      channelMappings: "ChannelMappings",
      channelsIn: "ChannelsIn",
      channelsOut: "ChannelsOut",
    },
  },
  { additionalProperties: s.json() },
);
