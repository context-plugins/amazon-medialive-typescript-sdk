import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { frameCaptureS3SettingsSchema, type FrameCaptureS3Settings } from "./frame-capture-s3-settings.js";

export type FrameCaptureCdnSettings = {
  frameCaptureS3Settings?: FrameCaptureS3Settings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const frameCaptureCdnSettingsSchema: Schema<FrameCaptureCdnSettings> =
  s.object<FrameCaptureCdnSettings>(
    {
      frameCaptureS3Settings: s.optional(s.lazy(() => frameCaptureS3SettingsSchema)),
      _keysMap: {
        frameCaptureS3Settings: "FrameCaptureS3Settings",
      },
    },
    { additionalProperties: s.json() },
  );
