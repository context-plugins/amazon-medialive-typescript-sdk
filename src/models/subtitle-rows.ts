import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Applies only when the input captions are Teletext and the output captions are DVB-Sub or Burn-In.
 * Choose the number of lines for the captions bitmap. The captions bitmap is 700 wide × 576 high
 * and will be laid over the video. For example, a value of 16 divides the bitmap into 16 lines,
 * with each line 36 pixels high (16 × 36 = 576). The default is 24 (24 pixels high). Enter the same
 * number in every encode in every output that converts the same Teletext source to DVB-Sub or
 * Burn-in.
 */
export const SubtitleRows = {
  Rows16: "ROWS_16",
  Rows20: "ROWS_20",
  Rows24: "ROWS_24",
} as const;
export type SubtitleRows = (typeof SubtitleRows)[keyof typeof SubtitleRows] | (string & {});

export const subtitleRowsSchema: EnumSchema<SubtitleRows> = s.enumOf<SubtitleRows>(SubtitleRows);
