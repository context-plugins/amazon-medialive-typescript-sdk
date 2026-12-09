import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { noRegionalBlackoutFlagSchema, type NoRegionalBlackoutFlag } from "./no-regional-blackout-flag.js";
import { webDeliveryAllowedFlagSchema, type WebDeliveryAllowedFlag } from "./web-delivery-allowed-flag.js";

export type Scte35TimeSignalApos = {
  /**
   * When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This
   * only applies to embedded SCTE 104/35 messages and does not apply to OOB messages.
   */
  adAvailOffset?: number;
  /**
   * When set to ignore, Segment Descriptors with noRegionalBlackoutFlag set to 0 will no longer
   * trigger blackouts or Ad Avail slates
   */
  noRegionalBlackoutFlag?: NoRegionalBlackoutFlag;
  /**
   * When set to ignore, Segment Descriptors with webDeliveryAllowedFlag set to 0 will no longer
   * trigger blackouts or Ad Avail slates
   */
  webDeliveryAllowedFlag?: WebDeliveryAllowedFlag;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scte35TimeSignalAposSchema: Schema<Scte35TimeSignalApos> = s.object<Scte35TimeSignalApos>(
  {
    adAvailOffset: s.optional(s.int()),
    noRegionalBlackoutFlag: s.optional(s.lazy(() => noRegionalBlackoutFlagSchema)),
    webDeliveryAllowedFlag: s.optional(s.lazy(() => webDeliveryAllowedFlagSchema)),
    _keysMap: {
      adAvailOffset: "AdAvailOffset",
      noRegionalBlackoutFlag: "NoRegionalBlackoutFlag",
      webDeliveryAllowedFlag: "WebDeliveryAllowedFlag",
    },
  },
  { additionalProperties: s.json() },
);
