import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Scte35ReturnToNetworkScheduleActionSettings = {
  /** The splice_event_id for the SCTE-35 splice_insert, as defined in SCTE-35. */
  spliceEventId: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scte35ReturnToNetworkScheduleActionSettingsSchema: Schema<Scte35ReturnToNetworkScheduleActionSettings> =
  s.object<Scte35ReturnToNetworkScheduleActionSettings>(
    {
      spliceEventId: s.int(),
      _keysMap: {
        spliceEventId: "SpliceEventId",
      },
    },
    { additionalProperties: s.json() },
  );
