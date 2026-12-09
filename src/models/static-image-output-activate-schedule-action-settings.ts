import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputLocationSchema, type InputLocation } from "./input-location.js";

export type StaticImageOutputActivateScheduleActionSettings = {
  /**
   * The duration in milliseconds for the image to remain on the video. If omitted or set to 0 the
   * duration is unlimited and the image will remain until it is explicitly deactivated.
   */
  duration?: number;
  /**
   * The time in milliseconds for the image to fade in. The fade-in starts at the start time of the
   * overlay. Default is 0 (no fade-in).
   */
  fadeIn?: number;
  /**
   * Applies only if a duration is specified. The time in milliseconds for the image to fade out.
   * The fade-out starts when the duration time is hit, so it effectively extends the duration.
   * Default is 0 (no fade-out).
   */
  fadeOut?: number;
  /**
   * The height of the image when inserted into the video, in pixels. The overlay will be scaled up
   * or down to the specified height. Leave blank to use the native height of the overlay.
   */
  height?: number;
  image: InputLocation;
  /**
   * Placement of the left edge of the overlay relative to the left edge of the video frame, in
   * pixels. 0 (the default) is the left edge of the frame. If the placement causes the overlay to
   * extend beyond the right edge of the underlying video, then the overlay is cropped on the right.
   */
  imageX?: number;
  /**
   * Placement of the top edge of the overlay relative to the top edge of the video frame, in
   * pixels. 0 (the default) is the top edge of the frame. If the placement causes the overlay to
   * extend beyond the bottom edge of the underlying video, then the overlay is cropped on the
   * bottom.
   */
  imageY?: number;
  /**
   * The number of the layer, 0 to 7. There are 8 layers that can be overlaid on the video, each
   * layer with a different image. The layers are in Z order, which means that overlays with higher
   * values of layer are inserted on top of overlays with lower values of layer. Default is 0.
   */
  layer?: number;
  /** Opacity of image where 0 is transparent and 100 is fully opaque. Default is 100. */
  opacity?: number;
  /** The name(s) of the output(s) the activation should apply to. */
  outputNames: string[];
  /**
   * The width of the image when inserted into the video, in pixels. The overlay will be scaled up
   * or down to the specified width. Leave blank to use the native width of the overlay.
   */
  width?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const staticImageOutputActivateScheduleActionSettingsSchema: Schema<StaticImageOutputActivateScheduleActionSettings> =
  s.object<StaticImageOutputActivateScheduleActionSettings>(
    {
      duration: s.optional(s.int()),
      fadeIn: s.optional(s.int()),
      fadeOut: s.optional(s.int()),
      height: s.optional(s.int()),
      image: inputLocationSchema,
      imageX: s.optional(s.int()),
      imageY: s.optional(s.int()),
      layer: s.optional(s.int()),
      opacity: s.optional(s.int()),
      outputNames: s.array(s.string()),
      width: s.optional(s.int()),
      _keysMap: {
        duration: "Duration",
        fadeIn: "FadeIn",
        fadeOut: "FadeOut",
        height: "Height",
        image: "Image",
        imageX: "ImageX",
        imageY: "ImageY",
        layer: "Layer",
        opacity: "Opacity",
        outputNames: "OutputNames",
        width: "Width",
      },
    },
    { additionalProperties: s.json() },
  );
