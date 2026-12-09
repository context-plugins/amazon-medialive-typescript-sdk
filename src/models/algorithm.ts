import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose one of the following audio normalization algorithms: ITU-R BS.1770-1: Ungated loudness. A
 * measurement of ungated average loudness for an entire piece of content, suitable for measurement
 * of short-form content under ATSC recommendation A/85. Supports up to 5.1 audio channels. ITU-R
 * BS.1770-2: Gated loudness. A measurement of gated average loudness compliant with the
 * requirements of EBU-R128. Supports up to 5.1 audio channels. ITU-R BS.1770-3: Modified peak. The
 * same loudness measurement algorithm as 1770-2, with an updated true peak measurement. ITU-R
 * BS.1770-4: Higher channel count. All
 */
export const Algorithm = {
  Itu17701: "ITU_1770_1",
  Itu17702: "ITU_1770_2",
  Itu17703: "ITU_1770_3",
  Itu17704: "ITU_1770_4",
} as const;
export type Algorithm = (typeof Algorithm)[keyof typeof Algorithm] | (string & {});

export const algorithmSchema: EnumSchema<Algorithm> = s.enumOf<Algorithm>(Algorithm);
