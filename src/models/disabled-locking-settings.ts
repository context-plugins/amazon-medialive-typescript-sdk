import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisabledLockingSettings = {
  /**
   * Optional. Only applies to CMAF Ingest Output Group and MediaPackage V2 Output Group. Enter a
   * value here to use a custom epoch, instead of the standard epoch (which started at
   * 1970-01-01T00:00:00 UTC). Specify the start time of the custom epoch, in YYYY-MM-DDTHH:MM:SS in
   * UTC. The time must be 2000-01-01T00:00:00 or later. Always set the MM:SS portion to 00:00.
   */
  customEpoch?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disabledLockingSettingsSchema: Schema<DisabledLockingSettings> =
  s.object<DisabledLockingSettings>(
    {
      customEpoch: s.optional(s.string()),
      _keysMap: {
        customEpoch: "CustomEpoch",
      },
    },
    { additionalProperties: s.json() },
  );
