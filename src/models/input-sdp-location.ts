import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputSdpLocation = {
  /** The index of the media stream in the SDP file for one SMPTE 2110 stream. */
  mediaIndex?: number;
  /** The URL of the SDP file for one SMPTE 2110 stream. */
  sdpUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputSdpLocationSchema: Schema<InputSdpLocation> = s.object<InputSdpLocation>(
  {
    mediaIndex: s.optional(s.int()),
    sdpUrl: s.optional(s.string()),
    _keysMap: {
      mediaIndex: "MediaIndex",
      sdpUrl: "SdpUrl",
    },
  },
  { additionalProperties: s.json() },
);
