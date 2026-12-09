import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelClassReservationResourceSpecificationSchema,
  type ChannelClassReservationResourceSpecification,
} from "./channel-class-reservation-resource-specification.js";
import {
  codecReservationResourceSpecificationSchema,
  type CodecReservationResourceSpecification,
} from "./codec-reservation-resource-specification.js";
import {
  maximumBitrateReservationResourceSpecificationSchema,
  type MaximumBitrateReservationResourceSpecification,
} from "./maximum-bitrate-reservation-resource-specification.js";
import { maximumFramerateSchema, type MaximumFramerate } from "./maximum-framerate.js";
import {
  resolutionReservationResourceSpecificationSchema,
  type ResolutionReservationResourceSpecification,
} from "./resolution-reservation-resource-specification.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";
import { specialFeatureSchema, type SpecialFeature } from "./special-feature.js";
import { videoQualitySchema, type VideoQuality } from "./video-quality.js";

export type ReservationResourceSpecification = {
  /** Channel class, e.g. 'STANDARD' */
  channelClass?: ChannelClassReservationResourceSpecification;
  /** Codec, e.g. 'AVC' */
  codec?: CodecReservationResourceSpecification;
  /** Maximum bitrate, e.g. 'MAX_20_MBPS' */
  maximumBitrate?: MaximumBitrateReservationResourceSpecification;
  /** Maximum framerate, e.g. 'MAX_30_FPS' (Outputs only) */
  maximumFramerate?: MaximumFramerate;
  /** Resolution, e.g. 'HD' */
  resolution?: ResolutionReservationResourceSpecification;
  /** Resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL' */
  resourceType?: ResourceType;
  /** Special feature, e.g. 'AUDIO_NORMALIZATION' (Channels only) */
  specialFeature?: SpecialFeature;
  /** Video quality, e.g. 'STANDARD' (Outputs only) */
  videoQuality?: VideoQuality;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationResourceSpecificationSchema: Schema<ReservationResourceSpecification> =
  s.object<ReservationResourceSpecification>(
    {
      channelClass: s.optional(s.lazy(() => channelClassReservationResourceSpecificationSchema)),
      codec: s.optional(s.lazy(() => codecReservationResourceSpecificationSchema)),
      maximumBitrate: s.optional(s.lazy(() => maximumBitrateReservationResourceSpecificationSchema)),
      maximumFramerate: s.optional(s.lazy(() => maximumFramerateSchema)),
      resolution: s.optional(s.lazy(() => resolutionReservationResourceSpecificationSchema)),
      resourceType: s.optional(s.lazy(() => resourceTypeSchema)),
      specialFeature: s.optional(s.lazy(() => specialFeatureSchema)),
      videoQuality: s.optional(s.lazy(() => videoQualitySchema)),
      _keysMap: {
        channelClass: "ChannelClass",
        codec: "Codec",
        maximumBitrate: "MaximumBitrate",
        maximumFramerate: "MaximumFramerate",
        resolution: "Resolution",
        resourceType: "ResourceType",
        specialFeature: "SpecialFeature",
        videoQuality: "VideoQuality",
      },
    },
    { additionalProperties: s.json() },
  );
