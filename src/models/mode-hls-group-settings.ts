import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If "vod", all segments are indexed and kept permanently in the destination and manifest. If
 * "live", only the number segments specified in keepSegments and indexNSegments are kept; newer
 * segments replace older segments, which may prevent players from rewinding all the way to the
 * beginning of the event. VOD mode uses HLS EXT-X-PLAYLIST-TYPE of EVENT while the channel is
 * running, converting it to a "VOD" type manifest on completion of the stream.
 */
export const ModeHlsGroupSettings = {
  Live: "LIVE",
  Vod: "VOD",
} as const;
export type ModeHlsGroupSettings =
  | (typeof ModeHlsGroupSettings)[keyof typeof ModeHlsGroupSettings]
  | (string & {});

export const modeHlsGroupSettingsSchema: EnumSchema<ModeHlsGroupSettings> =
  s.enumOf<ModeHlsGroupSettings>(ModeHlsGroupSettings);
