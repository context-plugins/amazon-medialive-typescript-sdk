import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CaptionRectangle = {
  /**
   * See the description in leftOffset. For height, specify the entire height of the rectangle as a
   * percentage of the underlying frame height. For example, \"80\" means the rectangle height is
   * 80% of the underlying frame height. The topOffset and rectangleHeight must add up to 100% or
   * less. This field corresponds to tts:extent - Y in the TTML standard.
   */
  height: number;
  /**
   * Applies only if you plan to convert these source captions to EBU-TT-D or TTML in an output.
   * (Make sure to leave the default if you don't have either of these formats in the output.) You
   * can define a display rectangle for the captions that is smaller than the underlying video
   * frame. You define the rectangle by specifying the position of the left edge, top edge, bottom
   * edge, and right edge of the rectangle, all within the underlying video frame. The units for the
   * measurements are percentages. If you specify a value for one of these fields, you must specify
   * a value for all of them. For leftOffset
   */
  leftOffset: number;
  /**
   * See the description in leftOffset. For topOffset, specify the position of the top edge of the
   * rectangle, as a percentage of the underlying frame height, and relative to the top edge of the
   * frame. For example, \"10\" means the measurement is 10% of the underlying frame height. The
   * rectangle top edge starts at that position from the top edge of the frame. This field
   * corresponds to tts:origin - Y in the TTML standard.
   */
  topOffset: number;
  /**
   * See the description in leftOffset. For width, specify the entire width of the rectangle as a
   * percentage of the underlying frame width. For example, \"80\" means the rectangle width is 80%
   * of the underlying frame width. The leftOffset and rectangleWidth must add up to 100% or less.
   * This field corresponds to tts:extent - X in the TTML standard.
   */
  width: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captionRectangleSchema: Schema<CaptionRectangle> = s.object<CaptionRectangle>(
  {
    height: s.float64(),
    leftOffset: s.float64(),
    topOffset: s.float64(),
    width: s.float64(),
    _keysMap: {
      height: "Height",
      leftOffset: "LeftOffset",
      topOffset: "TopOffset",
      width: "Width",
    },
  },
  { additionalProperties: s.json() },
);
