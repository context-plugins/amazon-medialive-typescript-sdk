import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AbWatermarkingCustomProfile = {
  /** The frequency with which watermarks will be embedded, in milliseconds. */
  embeddingFrequency: number;
  /** The number of frames after scene-cut to embed the watermark. */
  sceneCut: number;
  /** The target PSNR of the watermarked frame */
  targetPsnr: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const abWatermarkingCustomProfileSchema: Schema<AbWatermarkingCustomProfile> =
  s.object<AbWatermarkingCustomProfile>(
    {
      embeddingFrequency: s.float64(),
      sceneCut: s.float64(),
      targetPsnr: s.float64(),
      _keysMap: {
        embeddingFrequency: "EmbeddingFrequency",
        sceneCut: "SceneCut",
        targetPsnr: "TargetPsnr",
      },
    },
    { additionalProperties: s.json() },
  );
