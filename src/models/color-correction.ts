import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputColorSpaceSchema, type InputColorSpace } from "./input-color-space.js";
import { outputColorSpaceSchema, type OutputColorSpace } from "./output-color-space.js";

export type ColorCorrection = {
  /** The color space of the input. */
  inputColorSpace: InputColorSpace;
  /** The color space of the output. */
  outputColorSpace: OutputColorSpace;
  /** The URI of the 3D LUT file. The protocol must be 's3:' or 's3ssl:':. */
  uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const colorCorrectionSchema: Schema<ColorCorrection> = s.object<ColorCorrection>(
  {
    inputColorSpace: inputColorSpaceSchema,
    outputColorSpace: outputColorSpaceSchema,
    uri: s.string(),
    _keysMap: {
      inputColorSpace: "InputColorSpace",
      outputColorSpace: "OutputColorSpace",
      uri: "Uri",
    },
  },
  { additionalProperties: s.json() },
);
