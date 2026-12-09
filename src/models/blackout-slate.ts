import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputLocationSchema, type InputLocation } from "./input-location.js";
import { networkEndBlackoutSchema, type NetworkEndBlackout } from "./network-end-blackout.js";
import { stateBlackoutSlateSchema, type StateBlackoutSlate } from "./state-blackout-slate.js";

export type BlackoutSlate = {
  blackoutSlateImage?: InputLocation;
  /**
   * Setting to enabled causes the encoder to blackout the video, audio, and captions, and raise the
   * "Network Blackout Image" slate when an SCTE104/35 Network End Segmentation Descriptor is
   * encountered. The blackout will be lifted when the Network Start Segmentation Descriptor is
   * encountered. The Network End and Network Start descriptors must contain a network ID that
   * matches the value entered in "Network ID".
   */
  networkEndBlackout?: NetworkEndBlackout;
  networkEndBlackoutImage?: InputLocation;
  /**
   * Provides Network ID that matches EIDR ID format (e.g., "10.XXXX/XXXX-XXXX-XXXX-XXXX-XXXX-C").
   */
  networkId?: string;
  /**
   * When set to enabled, causes video, audio and captions to be blanked when indicated by program
   * metadata.
   */
  state?: StateBlackoutSlate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blackoutSlateSchema: Schema<BlackoutSlate> = s.object<BlackoutSlate>(
  {
    blackoutSlateImage: s.optional(s.lazy(() => inputLocationSchema)),
    networkEndBlackout: s.optional(s.lazy(() => networkEndBlackoutSchema)),
    networkEndBlackoutImage: s.optional(s.lazy(() => inputLocationSchema)),
    networkId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateBlackoutSlateSchema)),
    _keysMap: {
      blackoutSlateImage: "BlackoutSlateImage",
      networkEndBlackout: "NetworkEndBlackout",
      networkEndBlackoutImage: "NetworkEndBlackoutImage",
      networkId: "NetworkId",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
