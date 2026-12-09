import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TargetResourceType = {
  CloudfrontDistribution: "CLOUDFRONT_DISTRIBUTION",
  MedialiveMultiplex: "MEDIALIVE_MULTIPLEX",
  MedialiveChannel: "MEDIALIVE_CHANNEL",
  MedialiveInputDevice: "MEDIALIVE_INPUT_DEVICE",
  MediapackageChannel: "MEDIAPACKAGE_CHANNEL",
  MediapackageOriginEndpoint: "MEDIAPACKAGE_ORIGIN_ENDPOINT",
  MediaconnectFlow: "MEDIACONNECT_FLOW",
  S3Bucket: "S3_BUCKET",
  MediatailorPlaybackConfiguration: "MEDIATAILOR_PLAYBACK_CONFIGURATION",
  ElementalInferenceFeed: "ELEMENTAL_INFERENCE_FEED",
} as const;
export type TargetResourceType = (typeof TargetResourceType)[keyof typeof TargetResourceType] | (string & {});

export const targetResourceTypeSchema: EnumSchema<TargetResourceType> =
  s.enumOf<TargetResourceType>(TargetResourceType);
