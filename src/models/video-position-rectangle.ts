import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VideoPositionRectangle = {
  /** Height in pixels. Must be an even number. */
  height: number;
  /** Width in pixels. Must be an even number. */
  width: number;
  /** Left offset in pixels. Must be an even number. */
  x: number;
  /** Top offset in pixels. Must be an even number. */
  y: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoPositionRectangleSchema: Schema<VideoPositionRectangle> = s.object<VideoPositionRectangle>(
  {
    height: s.int(),
    width: s.int(),
    x: s.int(),
    y: s.int(),
    _keysMap: {
      height: "Height",
      width: "Width",
      x: "X",
      y: "Y",
    },
  },
  { additionalProperties: s.json() },
);
