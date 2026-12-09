import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { respondToAfdSchema, type RespondToAfd } from "./respond-to-afd.js";
import { scalingBehaviorSchema, type ScalingBehavior } from "./scaling-behavior.js";
import { videoCodecSettingsSchema, type VideoCodecSettings } from "./video-codec-settings.js";
import { videoPositionRectangleSchema, type VideoPositionRectangle } from "./video-position-rectangle.js";

export type VideoDescription = {
  codecSettings?: VideoCodecSettings;
  /**
   * Output video height, in pixels. Must be an even number. For most codecs, you can leave this
   * field and width blank in order to use the height and width (resolution) from the source. Note,
   * however, that leaving blank is not recommended. For the Frame Capture codec, height and width
   * are required.
   */
  height?: number;
  /**
   * The name of this VideoDescription. Outputs will use this name to uniquely identify this
   * Description. Description names should be unique within this Live Event.
   */
  name: string;
  /**
   * Indicates how MediaLive will respond to the AFD values that might be in the input video. If you
   * do not know what AFD signaling is, or if your downstream system has not given you guidance,
   * choose PASSTHROUGH. RESPOND: MediaLive clips the input video using a formula that uses the AFD
   * values (configured in afdSignaling ), the input display aspect ratio, and the output display
   * aspect ratio. MediaLive also includes the AFD values in the output, unless the codec for this
   * encode is FRAME_CAPTURE. PASSTHROUGH: MediaLive ignores the AFD values and does not clip the
   * video. But MediaLive does include the
   */
  respondToAfd?: RespondToAfd;
  /**
   * Configures how MediaLive transforms the video picture to match the output frame. Use
   * STRETCH_TO_OUTPUT to stretch the video to fill the output frame. The video might get distorted.
   * Use DEFAULT to insert pillar boxes or letter boxes around the video to fill the output frame.
   * The video won't get distorted. Use SMART_CROP to enable the smart crop feature that uses the
   * Elemental Inference service to crop the frame using AI - see the MediaLive User Guide for more
   * information.
   */
  scalingBehavior?: ScalingBehavior;
  /**
   * Changes the strength of the anti-alias filter used for scaling. 0 is the softest setting, 100
   * is the sharpest. A setting of 50 is recommended for most content.
   */
  sharpness?: number;
  /**
   * Output video width, in pixels. Must be an even number. For most codecs, you can leave this
   * field and height blank in order to use the height and width (resolution) from the source. Note,
   * however, that leaving blank is not recommended. For the Frame Capture codec, height and width
   * are required.
   */
  width?: number;
  cropRectangle?: VideoPositionRectangle;
  outputPositionRectangle?: VideoPositionRectangle;
  /**
   * Specifies the number of pixels of black border that will be inserted around the edge of the
   * encoded picture. Must be an even integer from 0 (no border, the default) up to 100. The width
   * and height of the VideoDescription must each be greater than twice this value. Cannot be used
   * together with {@link outputPositionRectangle} -- both govern the position of the encoded
   * content within the output frame.
   */
  border?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoDescriptionSchema: Schema<VideoDescription> = s.object<VideoDescription>(
  {
    codecSettings: s.optional(s.lazy(() => videoCodecSettingsSchema)),
    height: s.optional(s.int()),
    name: s.string(),
    respondToAfd: s.optional(s.lazy(() => respondToAfdSchema)),
    scalingBehavior: s.optional(s.lazy(() => scalingBehaviorSchema)),
    sharpness: s.optional(s.int()),
    width: s.optional(s.int()),
    cropRectangle: s.optional(s.lazy(() => videoPositionRectangleSchema)),
    outputPositionRectangle: s.optional(s.lazy(() => videoPositionRectangleSchema)),
    border: s.optional(s.int()),
    _keysMap: {
      codecSettings: "CodecSettings",
      height: "Height",
      name: "Name",
      respondToAfd: "RespondToAfd",
      scalingBehavior: "ScalingBehavior",
      sharpness: "Sharpness",
      width: "Width",
      cropRectangle: "CropRectangle",
      outputPositionRectangle: "OutputPositionRectangle",
      border: "Border",
    },
  },
  { additionalProperties: s.json() },
);
