import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputSdpLocationSchema, type InputSdpLocation } from "./input-sdp-location.js";

export type Smpte2110ReceiverGroupSdpSettings = {
  /**
   * A list of InputSdpLocations. Each item in the list specifies the SDP file and index for one
   * ancillary SMPTE 2110 stream. Each stream encapsulates one captions stream (out of any number
   * you can include) or the single SCTE 35 stream that you can include.
   */
  ancillarySdps?: InputSdpLocation[];
  /**
   * A list of InputSdpLocations. Each item in the list specifies the SDP file and index for one
   * audio SMPTE 2110 stream.
   */
  audioSdps?: InputSdpLocation[];
  videoSdp?: InputSdpLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smpte2110ReceiverGroupSdpSettingsSchema: Schema<Smpte2110ReceiverGroupSdpSettings> =
  s.object<Smpte2110ReceiverGroupSdpSettings>(
    {
      ancillarySdps: s.optional(s.array(s.lazy(() => inputSdpLocationSchema))),
      audioSdps: s.optional(s.array(s.lazy(() => inputSdpLocationSchema))),
      videoSdp: s.optional(s.lazy(() => inputSdpLocationSchema)),
      _keysMap: {
        ancillarySdps: "AncillarySdps",
        audioSdps: "AudioSdps",
        videoSdp: "VideoSdp",
      },
    },
    { additionalProperties: s.json() },
  );
