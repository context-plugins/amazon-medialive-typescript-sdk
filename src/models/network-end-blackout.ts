import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Setting to enabled causes the encoder to blackout the video, audio, and captions, and raise the
 * "Network Blackout Image" slate when an SCTE104/35 Network End Segmentation Descriptor is
 * encountered. The blackout will be lifted when the Network Start Segmentation Descriptor is
 * encountered. The Network End and Network Start descriptors must contain a network ID that matches
 * the value entered in "Network ID".
 */
export const NetworkEndBlackout = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type NetworkEndBlackout = (typeof NetworkEndBlackout)[keyof typeof NetworkEndBlackout] | (string & {});

export const networkEndBlackoutSchema: EnumSchema<NetworkEndBlackout> =
  s.enumOf<NetworkEndBlackout>(NetworkEndBlackout);
