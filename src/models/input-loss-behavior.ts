import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputLocationSchema, type InputLocation } from "./input-location.js";
import { inputLossImageTypeSchema, type InputLossImageType } from "./input-loss-image-type.js";

export type InputLossBehavior = {
  /** Documentation update needed */
  blackFrameMsec?: number;
  /**
   * When input loss image type is "color" this field specifies the color to use. Value: 6 hex
   * characters representing the values of RGB.
   */
  inputLossImageColor?: string;
  inputLossImageSlate?: InputLocation;
  /**
   * Indicates whether to substitute a solid color or a slate into the output after input loss
   * exceeds blackFrameMsec.
   */
  inputLossImageType?: InputLossImageType;
  /** Documentation update needed */
  repeatFrameMsec?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputLossBehaviorSchema: Schema<InputLossBehavior> = s.object<InputLossBehavior>(
  {
    blackFrameMsec: s.optional(s.int()),
    inputLossImageColor: s.optional(s.string()),
    inputLossImageSlate: s.optional(s.lazy(() => inputLocationSchema)),
    inputLossImageType: s.optional(s.lazy(() => inputLossImageTypeSchema)),
    repeatFrameMsec: s.optional(s.int()),
    _keysMap: {
      blackFrameMsec: "BlackFrameMsec",
      inputLossImageColor: "InputLossImageColor",
      inputLossImageSlate: "InputLossImageSlate",
      inputLossImageType: "InputLossImageType",
      repeatFrameMsec: "RepeatFrameMsec",
    },
  },
  { additionalProperties: s.json() },
);
