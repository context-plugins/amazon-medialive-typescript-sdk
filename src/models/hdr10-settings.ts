import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Hdr10Settings = {
  /**
   * Maximum Content Light Level An integer metadata value defining the maximum light level, in
   * nits, of any single pixel within an encoded HDR video stream or file.
   */
  maxCll?: number;
  /**
   * Maximum Frame Average Light Level An integer metadata value defining the maximum average light
   * level, in nits, for any single frame within an encoded HDR video stream or file.
   */
  maxFall?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hdr10SettingsSchema: Schema<Hdr10Settings> = s.object<Hdr10Settings>(
  {
    maxCll: s.optional(s.int()),
    maxFall: s.optional(s.int()),
    _keysMap: {
      maxCll: "MaxCll",
      maxFall: "MaxFall",
    },
  },
  { additionalProperties: s.json() },
);
