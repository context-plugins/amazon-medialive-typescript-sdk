import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { convert608To708Schema, type Convert608To708 } from "./convert608-to708.js";
import { scte20DetectionSchema, type Scte20Detection } from "./scte20-detection.js";

export type EmbeddedSourceSettings = {
  /**
   * If upconvert, 608 data is both passed through via the "608 compatibility bytes" fields of the
   * 708 wrapper as well as translated into 708. 708 data present in the source content will be
   * discarded.
   */
  convert608To708?: Convert608To708;
  /**
   * Set to "auto" to handle streams with intermittent and/or non-aligned SCTE-20 and Embedded
   * captions.
   */
  scte20Detection?: Scte20Detection;
  /**
   * Specifies the 608/708 channel number within the video track from which to extract captions.
   * Unused for passthrough.
   */
  source608ChannelNumber?: number;
  /** This field is unused and deprecated. */
  source608TrackNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const embeddedSourceSettingsSchema: Schema<EmbeddedSourceSettings> = s.object<EmbeddedSourceSettings>(
  {
    convert608To708: s.optional(s.lazy(() => convert608To708Schema)),
    scte20Detection: s.optional(s.lazy(() => scte20DetectionSchema)),
    source608ChannelNumber: s.optional(s.int()),
    source608TrackNumber: s.optional(s.int()),
    _keysMap: {
      convert608To708: "Convert608To708",
      scte20Detection: "Scte20Detection",
      source608ChannelNumber: "Source608ChannelNumber",
      source608TrackNumber: "Source608TrackNumber",
    },
  },
  { additionalProperties: s.json() },
);
