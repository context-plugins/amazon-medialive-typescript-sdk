import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { frameCaptureCdnSettingsSchema, type FrameCaptureCdnSettings } from "./frame-capture-cdn-settings.js";
import { outputLocationRefSchema, type OutputLocationRef } from "./output-location-ref.js";

export type FrameCaptureGroupSettings = {
  destination: OutputLocationRef;
  frameCaptureCdnSettings?: FrameCaptureCdnSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const frameCaptureGroupSettingsSchema: Schema<FrameCaptureGroupSettings> =
  s.object<FrameCaptureGroupSettings>(
    {
      destination: outputLocationRefSchema,
      frameCaptureCdnSettings: s.optional(s.lazy(() => frameCaptureCdnSettingsSchema)),
      _keysMap: {
        destination: "Destination",
        frameCaptureCdnSettings: "FrameCaptureCdnSettings",
      },
    },
    { additionalProperties: s.json() },
  );
