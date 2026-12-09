import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { postFilterSharpeningSchema, type PostFilterSharpening } from "./post-filter-sharpening.js";
import {
  strengthBandwidthReductionFilterSettingsSchema,
  type StrengthBandwidthReductionFilterSettings,
} from "./strength-bandwidth-reduction-filter-settings.js";

export type BandwidthReductionFilterSettings = {
  /**
   * Configures the sharpening control, which is available when the bandwidth reduction filter is
   * enabled. This control sharpens edges and contours, which produces a specific artistic effect
   * that you might want. We recommend that you test each of the values (including DISABLED) to
   * observe the sharpening effect on the content.
   */
  postFilterSharpening?: PostFilterSharpening;
  /**
   * Enables the bandwidth reduction filter. The filter strengths range from 1 to 4. We recommend
   * that you always enable this filter and use AUTO, to let MediaLive apply the optimum filtering
   * for the context.
   */
  strength?: StrengthBandwidthReductionFilterSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bandwidthReductionFilterSettingsSchema: Schema<BandwidthReductionFilterSettings> =
  s.object<BandwidthReductionFilterSettings>(
    {
      postFilterSharpening: s.optional(s.lazy(() => postFilterSharpeningSchema)),
      strength: s.optional(s.lazy(() => strengthBandwidthReductionFilterSettingsSchema)),
      _keysMap: {
        postFilterSharpening: "PostFilterSharpening",
        strength: "Strength",
      },
    },
    { additionalProperties: s.json() },
  );
