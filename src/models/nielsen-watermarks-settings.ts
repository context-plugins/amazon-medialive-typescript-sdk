import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nielsenCbetSchema, type NielsenCbet } from "./nielsen-cbet.js";
import { nielsenDistributionTypeSchema, type NielsenDistributionType } from "./nielsen-distribution-type.js";
import { nielsenNaesIiNwSchema, type NielsenNaesIiNw } from "./nielsen-naes-ii-nw.js";
import { nielsenNwOnlySchema, type NielsenNwOnly } from "./nielsen-nw-only.js";

export type NielsenWatermarksSettings = {
  nielsenCbetSettings?: NielsenCbet;
  /**
   * Choose the distribution types that you want to assign to the watermarks: - PROGRAM_CONTENT -
   * FINAL_DISTRIBUTOR
   */
  nielsenDistributionType?: NielsenDistributionType;
  nielsenNaesIiNwSettings?: NielsenNaesIiNw;
  nielsenNwOnlySettings?: NielsenNwOnly;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nielsenWatermarksSettingsSchema: Schema<NielsenWatermarksSettings> =
  s.object<NielsenWatermarksSettings>(
    {
      nielsenCbetSettings: s.optional(s.lazy(() => nielsenCbetSchema)),
      nielsenDistributionType: s.optional(s.lazy(() => nielsenDistributionTypeSchema)),
      nielsenNaesIiNwSettings: s.optional(s.lazy(() => nielsenNaesIiNwSchema)),
      nielsenNwOnlySettings: s.optional(s.lazy(() => nielsenNwOnlySchema)),
      _keysMap: {
        nielsenCbetSettings: "NielsenCbetSettings",
        nielsenDistributionType: "NielsenDistributionType",
        nielsenNaesIiNwSettings: "NielsenNaesIiNwSettings",
        nielsenNwOnlySettings: "NielsenNwOnlySettings",
      },
    },
    { additionalProperties: s.json() },
  );
