import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { captionRectangleSchema, type CaptionRectangle } from "./caption-rectangle.js";

export type TeletextSourceSettings = {
  outputRectangle?: CaptionRectangle;
  /**
   * Specifies the teletext page number within the data stream from which to extract captions. Range
   * of 0x100 (256) to 0x8FF (2303). Unused for passthrough. Should be specified as a hexadecimal
   * string with no "0x" prefix.
   */
  pageNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teletextSourceSettingsSchema: Schema<TeletextSourceSettings> = s.object<TeletextSourceSettings>(
  {
    outputRectangle: s.optional(s.lazy(() => captionRectangleSchema)),
    pageNumber: s.optional(s.string()),
    _keysMap: {
      outputRectangle: "OutputRectangle",
      pageNumber: "PageNumber",
    },
  },
  { additionalProperties: s.json() },
);
