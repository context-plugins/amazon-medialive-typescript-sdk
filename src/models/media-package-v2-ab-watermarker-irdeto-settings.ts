import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  abWatermarkingCustomProfileSchema,
  type AbWatermarkingCustomProfile,
} from "./ab-watermarking-custom-profile.js";
import { outputLocationRefSchema, type OutputLocationRef } from "./output-location-ref.js";
import { profileCamcordingSchema, type ProfileCamcording } from "./profile-camcording.js";
import { watermarkIdLengthSchema, type WatermarkIdLength } from "./watermark-id-length.js";

export type MediaPackageV2AbWatermarkerIrdetoSettings = {
  /** The "B" pipeline renditions for the additional destinations. */
  additionalDestinationsAlternateDestinations?: OutputLocationRef[];
  alternateDestination: OutputLocationRef;
  customProfile?: AbWatermarkingCustomProfile;
  /** The name of the Secrets Manager secret containing the license file. */
  license?: string;
  /** The vendor-provided Operator ID. */
  operatorId: number;
  /**
   * The number of segments per watermarking bit. The total duration of the watermarking bit should
   * be the LCM (least common multiple) of all segments sizes emitted by the downstream packager.
   */
  polyPeriod?: number;
  /** The vendor-provided profile choice. */
  profile: ProfileCamcording;
  /** The number of bits that compose the watermarking identifier to be embedded. */
  watermarkIdLength?: WatermarkIdLength;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaPackageV2AbWatermarkerIrdetoSettingsSchema: Schema<MediaPackageV2AbWatermarkerIrdetoSettings> =
  s.object<MediaPackageV2AbWatermarkerIrdetoSettings>(
    {
      additionalDestinationsAlternateDestinations: s.optional(s.array(s.lazy(() => outputLocationRefSchema))),
      alternateDestination: outputLocationRefSchema,
      customProfile: s.optional(s.lazy(() => abWatermarkingCustomProfileSchema)),
      license: s.optional(s.string()),
      operatorId: s.int(),
      polyPeriod: s.optional(s.int()),
      profile: profileCamcordingSchema,
      watermarkIdLength: s.optional(s.lazy(() => watermarkIdLengthSchema)),
      _keysMap: {
        additionalDestinationsAlternateDestinations: "AdditionalDestinationsAlternateDestinations",
        alternateDestination: "AlternateDestination",
        customProfile: "CustomProfile",
        license: "License",
        operatorId: "OperatorId",
        polyPeriod: "PolyPeriod",
        profile: "Profile",
        watermarkIdLength: "WatermarkIdLength",
      },
    },
    { additionalProperties: s.json() },
  );
