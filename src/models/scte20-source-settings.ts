import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { convert608To708Schema, type Convert608To708 } from "./convert608-to708.js";

export type Scte20SourceSettings = {
  /**
   * If upconvert, 608 data is both passed through via the "608 compatibility bytes" fields of the
   * 708 wrapper as well as translated into 708. 708 data present in the source content will be
   * discarded.
   */
  convert608To708?: Convert608To708;
  /**
   * Specifies the 608/708 channel number within the video track from which to extract captions.
   * Unused for passthrough.
   */
  source608ChannelNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scte20SourceSettingsSchema: Schema<Scte20SourceSettings> = s.object<Scte20SourceSettings>(
  {
    convert608To708: s.optional(s.lazy(() => convert608To708Schema)),
    source608ChannelNumber: s.optional(s.int()),
    _keysMap: {
      convert608To708: "Convert608To708",
      source608ChannelNumber: "Source608ChannelNumber",
    },
  },
  { additionalProperties: s.json() },
);
