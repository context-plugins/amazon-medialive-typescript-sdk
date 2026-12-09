import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Esam = {
  /** Sent as acquisitionPointIdentity to identify the MediaLive channel to the POIS. */
  acquisitionPointId: string;
  /**
   * When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time. This
   * only applies to embedded SCTE 104/35 messages and does not apply to OOB messages.
   */
  adAvailOffset?: number;
  /** Documentation update needed */
  passwordParam?: string;
  /**
   * The URL of the signal conditioner endpoint on the Placement Opportunity Information System
   * (POIS). MediaLive sends SignalProcessingEvents here when SCTE-35 messages are read.
   */
  poisEndpoint: string;
  /** Documentation update needed */
  username?: string;
  /** Optional data sent as zoneIdentity to identify the MediaLive channel to the POIS. */
  zoneIdentity?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esamSchema: Schema<Esam> = s.object<Esam>(
  {
    acquisitionPointId: s.string(),
    adAvailOffset: s.optional(s.int()),
    passwordParam: s.optional(s.string()),
    poisEndpoint: s.string(),
    username: s.optional(s.string()),
    zoneIdentity: s.optional(s.string()),
    _keysMap: {
      acquisitionPointId: "AcquisitionPointId",
      adAvailOffset: "AdAvailOffset",
      passwordParam: "PasswordParam",
      poisEndpoint: "PoisEndpoint",
      username: "Username",
      zoneIdentity: "ZoneIdentity",
    },
  },
  { additionalProperties: s.json() },
);
