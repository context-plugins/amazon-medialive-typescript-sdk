import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timezoneSchema, type Timezone } from "./timezone.js";

export type NielsenNaesIiNw = {
  /** Enter the check digit string for the watermark */
  checkDigitString: string;
  /** Enter the Nielsen Source ID (SID) to include in the watermark */
  sid: number;
  /**
   * Choose the timezone for the time stamps in the watermark. If not provided, the timestamps will
   * be in Coordinated Universal Time (UTC)
   */
  timezone?: Timezone;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nielsenNaesIiNwSchema: Schema<NielsenNaesIiNw> = s.object<NielsenNaesIiNw>(
  {
    checkDigitString: s.string(),
    sid: s.float64(),
    timezone: s.optional(s.lazy(() => timezoneSchema)),
    _keysMap: {
      checkDigitString: "CheckDigitString",
      sid: "Sid",
      timezone: "Timezone",
    },
  },
  { additionalProperties: s.json() },
);
