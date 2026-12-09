import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AdMarkerRtmpGroupSettings = {
  OnCuePointScte35: "ON_CUE_POINT_SCTE35",
} as const;
export type AdMarkerRtmpGroupSettings =
  | (typeof AdMarkerRtmpGroupSettings)[keyof typeof AdMarkerRtmpGroupSettings]
  | (string & {});

export const adMarkerRtmpGroupSettingsSchema: EnumSchema<AdMarkerRtmpGroupSettings> =
  s.enumOf<AdMarkerRtmpGroupSettings>(AdMarkerRtmpGroupSettings);
