import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codingModeEac3AtmosSettingsSchema,
  type CodingModeEac3AtmosSettings,
} from "./coding-mode-eac3-atmos-settings.js";
import { drcLineSchema, type DrcLine } from "./drc-line.js";
import { drcRfSchema, type DrcRf } from "./drc-rf.js";

export type Eac3AtmosSettings = {
  /** Average bitrate in bits/second. Valid bitrates depend on the coding mode. */
  bitrate?: number;
  /** Dolby Digital Plus with Dolby Atmos coding mode. Determines number of channels. */
  codingMode?: CodingModeEac3AtmosSettings;
  /** Sets the dialnorm for the output. Default 23. */
  dialnorm?: number;
  /** Sets the Dolby dynamic range compression profile. */
  drcLine?: DrcLine;
  /**
   * Sets the profile for heavy Dolby dynamic range compression, ensures that the instantaneous
   * signal peaks do not exceed specified levels.
   */
  drcRf?: DrcRf;
  /**
   * Height dimensional trim. Sets the maximum amount to attenuate the height channels when the
   * downstream player isn??t configured to handle Dolby Digital Plus with Dolby Atmos and must
   * remix the channels.
   */
  heightTrim?: number;
  /**
   * Surround dimensional trim. Sets the maximum amount to attenuate the surround channels when the
   * downstream player isn't configured to handle Dolby Digital Plus with Dolby Atmos and must remix
   * the channels.
   */
  surroundTrim?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eac3AtmosSettingsSchema: Schema<Eac3AtmosSettings> = s.object<Eac3AtmosSettings>(
  {
    bitrate: s.optional(s.float64()),
    codingMode: s.optional(s.lazy(() => codingModeEac3AtmosSettingsSchema)),
    dialnorm: s.optional(s.int()),
    drcLine: s.optional(s.lazy(() => drcLineSchema)),
    drcRf: s.optional(s.lazy(() => drcRfSchema)),
    heightTrim: s.optional(s.float64()),
    surroundTrim: s.optional(s.float64()),
    _keysMap: {
      bitrate: "Bitrate",
      codingMode: "CodingMode",
      dialnorm: "Dialnorm",
      drcLine: "DrcLine",
      drcRf: "DrcRf",
      heightTrim: "HeightTrim",
      surroundTrim: "SurroundTrim",
    },
  },
  { additionalProperties: s.json() },
);
